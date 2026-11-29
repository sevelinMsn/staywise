import { Router } from "express";
import { BookingStatus, Prisma } from "../../generated/prisma/client";
import { prisma } from "../lib/prisma";
import { currentUser, requireManager } from "../middleware/auth";
import { sendBookingRequestedEmails, sendBookingStatusEmail } from "../utils/bookingEmails";

const router = Router();

function nightsBetween(checkIn: Date, checkOut: Date) {
  const ms = checkOut.getTime() - checkIn.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

function startOfDay(value: Date) {
  return new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()));
}

function formatBooking(
  booking: Prisma.BookingGetPayload<{
    include: {
      accommodation: {
        select: {
          id: true;
          name: true;
          location: true;
          imageUrl: true;
          tenantId: true;
          tenant: { select: { id: true; name: true; contactEmail: true } };
        };
      };
    };
  }>
) {
  return {
    id: booking.id,
    guestName: booking.guestName,
    guestEmail: booking.guestEmail,
    guestPhone: booking.guestPhone,
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    guests: booking.guests,
    notes: booking.notes,
    status: booking.status,
    nights: booking.nights,
    totalPrice: Number(booking.totalPrice),
    createdAt: booking.createdAt,
    accommodation: {
      id: booking.accommodation.id,
      name: booking.accommodation.name,
      location: booking.accommodation.location,
      imageUrl: booking.accommodation.imageUrl,
      tenantId: booking.accommodation.tenantId,
      tenant: booking.accommodation.tenant
        ? {
            id: booking.accommodation.tenant.id,
            name: booking.accommodation.tenant.name,
          }
        : null,
    },
  };
}

const bookingInclude = {
  accommodation: {
    select: {
      id: true,
      name: true,
      location: true,
      imageUrl: true,
      tenantId: true,
      tenant: { select: { id: true, name: true, contactEmail: true } },
    },
  },
} as const;

function emailPayload(
  booking: Prisma.BookingGetPayload<{ include: typeof bookingInclude }>
) {
  return {
    guestName: booking.guestName,
    guestEmail: booking.guestEmail,
    guestPhone: booking.guestPhone,
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    guests: booking.guests,
    nights: booking.nights,
    totalPrice: Number(booking.totalPrice),
    status: booking.status,
    accommodationName: booking.accommodation.name,
    accommodationLocation: booking.accommodation.location,
    landlordName: booking.accommodation.tenant?.name,
    landlordEmail: booking.accommodation.tenant?.contactEmail,
  };
}

router.post("/", async (req, res) => {
  const accommodationId = String(req.body.accommodationId || "").trim();
  const guestName = String(req.body.guestName || "").trim();
  const guestEmail = String(req.body.guestEmail || "").trim().toLowerCase();
  const guestPhone = String(req.body.guestPhone || "").trim();
  const notes = String(req.body.notes || "").trim() || null;
  const guests = Number(req.body.guests || 1);
  const checkIn = req.body.checkIn ? startOfDay(new Date(req.body.checkIn)) : null;
  const checkOut = req.body.checkOut ? startOfDay(new Date(req.body.checkOut)) : null;

  if (!accommodationId) return res.status(400).json({ message: "Accommodation is required." });
  if (!guestName) return res.status(400).json({ message: "Guest name is required." });
  if (!guestEmail) return res.status(400).json({ message: "Guest email is required." });
  if (!guestPhone) return res.status(400).json({ message: "Guest phone is required." });
  if (!checkIn || Number.isNaN(checkIn.getTime())) {
    return res.status(400).json({ message: "Check-in date is required." });
  }
  if (!checkOut || Number.isNaN(checkOut.getTime())) {
    return res.status(400).json({ message: "Check-out date is required." });
  }
  if (checkOut <= checkIn) {
    return res.status(400).json({ message: "Check-out must be after check-in." });
  }
  if (Number.isNaN(guests) || guests < 1) {
    return res.status(400).json({ message: "Guests must be at least 1." });
  }

  const accommodation = await prisma.accommodation.findUnique({
    where: { id: accommodationId },
  });

  if (!accommodation) {
    return res.status(404).json({ message: "Accommodation not found." });
  }

  const overlap = await prisma.booking.findFirst({
    where: {
      accommodationId,
      status: "CONFIRMED",
      checkIn: { lt: checkOut },
      checkOut: { gt: checkIn },
    },
  });

  if (overlap) {
    return res.status(409).json({
      message: "Those dates are already booked. Please choose different dates.",
    });
  }

  const nights = nightsBetween(checkIn, checkOut);
  const totalPrice = Number(accommodation.pricePerNight) * nights;

  const booking = await prisma.booking.create({
    data: {
      guestName,
      guestEmail,
      guestPhone,
      checkIn,
      checkOut,
      guests,
      notes,
      nights,
      totalPrice,
      accommodationId,
    },
    include: bookingInclude,
  });

  // Email failure must not block the booking itself.
  await sendBookingRequestedEmails(emailPayload(booking));

  return res.status(201).json({ booking: formatBooking(booking) });
});

router.get("/", requireManager, async (_req, res) => {
  const user = currentUser(res);
  const where: Prisma.BookingWhereInput =
    user.role === "ADMIN" ? {} : { accommodation: { tenantId: user.tenantId || "" } };

  const bookings = await prisma.booking.findMany({
    where,
    include: bookingInclude,
    orderBy: { createdAt: "desc" },
  });

  return res.json({ count: bookings.length, bookings: bookings.map(formatBooking) });
});

router.patch("/:id/status", requireManager, async (req, res) => {
  const status = req.body.status as BookingStatus;
  if (status !== "PENDING" && status !== "CONFIRMED" && status !== "CANCELLED") {
    return res.status(400).json({ message: "Status must be PENDING, CONFIRMED, or CANCELLED." });
  }

  const existing = await prisma.booking.findUnique({
    where: { id: req.params.id },
    include: { accommodation: true },
  });

  if (!existing) {
    return res.status(404).json({ message: "Booking not found." });
  }

  const user = currentUser(res);
  if (user.role !== "ADMIN" && existing.accommodation.tenantId !== user.tenantId) {
    return res.status(403).json({ message: "You can only manage bookings for your own buildings." });
  }

  if (status === "CONFIRMED") {
    const overlap = await prisma.booking.findFirst({
      where: {
        id: { not: existing.id },
        accommodationId: existing.accommodationId,
        status: "CONFIRMED",
        checkIn: { lt: existing.checkOut },
        checkOut: { gt: existing.checkIn },
      },
    });

    if (overlap) {
      return res.status(409).json({
        message: "Another confirmed booking already covers these dates.",
      });
    }
  }

  const booking = await prisma.booking.update({
    where: { id: existing.id },
    data: { status },
    include: bookingInclude,
  });

  await sendBookingStatusEmail(emailPayload(booking));

  return res.json({ booking: formatBooking(booking) });
});

export default router;
