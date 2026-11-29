import { Response, Router } from "express";
import { AccommodationType, Prisma } from "../../generated/prisma/client";
import { prisma } from "../lib/prisma";
import { formatAccommodation } from "../utils/format";
import { currentUser, requireManager } from "../middleware/auth";

const router = Router();

function parseType(value: unknown): AccommodationType | undefined {
  if (value === "HOTEL" || value === "GUEST_HOUSE") {
    return value;
  }
  return undefined;
}

function parseFacilityNames(value: unknown) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value === "string" && value.trim()) {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }

  return [];
}

router.get("/", async (req, res) => {
  const search = String(req.query.q || req.query.search || "").trim();
  const location = String(req.query.location || "").trim();
  const minPrice = Number(req.query.minPrice);
  const maxPrice = Number(req.query.maxPrice);
  const type = parseType(req.query.type);
  const facilityNames = parseFacilityNames(req.query.facilities);

  const where: Prisma.AccommodationWhereInput = {};

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { location: { contains: search, mode: "insensitive" } },
    ];
  }

  if (location) {
    where.location = { contains: location, mode: "insensitive" };
  }

  if (!Number.isNaN(minPrice) || !Number.isNaN(maxPrice)) {
    where.pricePerNight = {};
    if (!Number.isNaN(minPrice)) {
      where.pricePerNight.gte = minPrice;
    }
    if (!Number.isNaN(maxPrice)) {
      where.pricePerNight.lte = maxPrice;
    }
  }

  if (type) {
    where.type = type;
  }

  if (facilityNames.length) {
    where.AND = facilityNames.map((name) => ({
      facilities: {
        some: { name: { equals: name, mode: "insensitive" } },
      },
    }));
  }

  const accommodations = await prisma.accommodation.findMany({
    where,
    include: {
      facilities: { orderBy: { name: "asc" } },
      tenant: { select: { id: true, name: true, location: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return res.json({
    count: accommodations.length,
    accommodations: accommodations.map(formatAccommodation),
  });
});

router.get("/mine", requireManager, async (req, res) => {
  const user = currentUser(res);
  const where: Prisma.AccommodationWhereInput =
    user.role === "ADMIN" ? {} : { tenantId: user.tenantId || "" };

  const accommodations = await prisma.accommodation.findMany({
    where,
    include: {
      facilities: { orderBy: { name: "asc" } },
      tenant: { select: { id: true, name: true, location: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return res.json({
    count: accommodations.length,
    accommodations: accommodations.map(formatAccommodation),
  });
});

router.get("/:id", async (req, res) => {
  const accommodation = await prisma.accommodation.findUnique({
    where: { id: req.params.id },
    include: {
      facilities: { orderBy: { name: "asc" } },
      tenant: { select: { id: true, name: true, location: true } },
    },
  });

  if (!accommodation) {
    return res.status(404).json({ message: "Accommodation not found." });
  }

  return res.json({ accommodation: formatAccommodation(accommodation) });
});

router.post("/", requireManager, async (req, res) => {
  const payload = validateAccommodationBody(req.body);

  if ("error" in payload) {
    return res.status(400).json({ message: payload.error });
  }

  const tenantId = await resolveTenantId(res, req.body.tenantId);
  if ("error" in tenantId) {
    return res.status(400).json({ message: tenantId.error });
  }

  const facilities = await connectFacilities(payload.facilityNames);

  const accommodation = await prisma.accommodation.create({
    data: {
      name: payload.name,
      description: payload.description,
      location: payload.location,
      pricePerNight: payload.pricePerNight,
      type: payload.type,
      imageUrl: payload.imageUrl,
      rating: payload.rating,
      tenantId: tenantId.value,
      facilities: { connect: facilities.map((facility) => ({ id: facility.id })) },
    },
    include: {
      facilities: { orderBy: { name: "asc" } },
      tenant: { select: { id: true, name: true, location: true } },
    },
  });

  return res.status(201).json({ accommodation: formatAccommodation(accommodation) });
});

router.put("/:id", requireManager, async (req, res) => {
  const existing = await prisma.accommodation.findUnique({
    where: { id: req.params.id },
  });

  if (!existing) {
    return res.status(404).json({ message: "Accommodation not found." });
  }

  if (!canManageListing(res, existing.tenantId)) {
    return res.status(403).json({ message: "You can only update listings that belong to your organisation." });
  }

  const payload = validateAccommodationBody(req.body);

  if ("error" in payload) {
    return res.status(400).json({ message: payload.error });
  }

  const facilities = await connectFacilities(payload.facilityNames);

  const accommodation = await prisma.accommodation.update({
    where: { id: req.params.id },
    data: {
      name: payload.name,
      description: payload.description,
      location: payload.location,
      pricePerNight: payload.pricePerNight,
      type: payload.type,
      imageUrl: payload.imageUrl,
      rating: payload.rating,
      facilities: { set: facilities.map((facility) => ({ id: facility.id })) },
    },
    include: {
      facilities: { orderBy: { name: "asc" } },
      tenant: { select: { id: true, name: true, location: true } },
    },
  });

  return res.json({ accommodation: formatAccommodation(accommodation) });
});

router.delete("/:id", requireManager, async (req, res) => {
  const existing = await prisma.accommodation.findUnique({
    where: { id: req.params.id },
  });

  if (!existing) {
    return res.status(404).json({ message: "Accommodation not found." });
  }

  if (!canManageListing(res, existing.tenantId)) {
    return res.status(403).json({ message: "You can only delete listings that belong to your organisation." });
  }

  await prisma.accommodation.delete({ where: { id: req.params.id } });

  return res.json({ message: "Accommodation deleted." });
});

function validateAccommodationBody(body: Record<string, unknown>) {
  const name = String(body.name || "").trim();
  const description = String(body.description || "").trim();
  const location = String(body.location || "").trim();
  const imageUrl = String(body.imageUrl || "").trim();
  const pricePerNight = Number(body.pricePerNight);
  const type = parseType(body.type);
  const rating = body.rating === undefined || body.rating === "" ? 4 : Number(body.rating);
  const facilityNames = parseFacilityNames(body.facilities);

  if (!name) return { error: "Name is required." };
  if (!description) return { error: "Description is required." };
  if (!location) return { error: "Location is required." };
  if (!imageUrl) return { error: "Image URL is required." };
  if (!type) return { error: "Type must be HOTEL or GUEST_HOUSE." };
  if (Number.isNaN(pricePerNight) || pricePerNight <= 0) {
    return { error: "Price per night must be a number greater than 0." };
  }
  if (Number.isNaN(rating) || rating < 0 || rating > 5) {
    return { error: "Rating must be a number between 0 and 5." };
  }

  return { name, description, location, imageUrl, pricePerNight, type, rating, facilityNames };
}

async function connectFacilities(names: string[]) {
  const uniqueNames = [...new Set(names.map((name) => name.trim()).filter(Boolean))];

  const facilities = [];

  for (const name of uniqueNames) {
    const facility = await prisma.facility.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    facilities.push(facility);
  }

  return facilities;
}

function canManageListing(res: Response, tenantId: string) {
  const user = currentUser(res);
  return user.role === "ADMIN" || user.tenantId === tenantId;
}

async function resolveTenantId(res: Response, requestedTenantId: unknown) {
  const user = currentUser(res);

  if (user.role === "TENANT") {
    if (!user.tenantId) {
      return { error: "Your account is not linked to a tenant organisation." };
    }
    return { value: user.tenantId };
  }

  const tenantId = String(requestedTenantId || "").trim();
  if (!tenantId) {
    return { error: "Select the tenant who owns this listing." };
  }

  const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
  if (!tenant) {
    return { error: "Selected tenant was not found." };
  }

  return { value: tenantId };
}

export default router;
