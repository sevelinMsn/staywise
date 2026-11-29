"use client";

import { useEffect, useState } from "react";
import { fetchBookings, updateBookingStatus } from "@/lib/api";
import { formatRwf } from "@/lib/money";
import { Booking, BookingStatus } from "@/lib/types";

const statusStyles: Record<BookingStatus, string> = {
  PENDING: "bg-accent/15 text-navy",
  CONFIRMED: "bg-secondary/15 text-secondary",
  CANCELLED: "bg-red-50 text-red-600",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BookingsList() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");

  function loadBookings() {
    fetchBookings()
      .then((data) => setBookings(data.bookings))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function changeStatus(id: string, status: BookingStatus) {
    try {
      await updateBookingStatus(id, status);
      loadBookings();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update booking.");
    }
  }

  return (
    <div>
      {error ? <p className="mb-4 text-sm text-red-600">{error}</p> : null}
      {!bookings.length ? (
        <p className="rounded-2xl border border-line bg-white p-8 text-sm text-muted">
          No bookings yet.
        </p>
      ) : null}
      <div className="space-y-4">
        {bookings.map((booking) => (
          <article key={booking.id} className="rounded-2xl border border-line bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-navy">{booking.accommodation.name}</h3>
                <p className="mt-1 text-sm text-muted">{booking.accommodation.location}</p>
                <p className="mt-2 text-sm text-navy">
                  {booking.guestName} · {booking.guestEmail} · {booking.guestPhone}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)} · {booking.guests}{" "}
                  guest{booking.guests === 1 ? "" : "s"} · {booking.nights} night
                  {booking.nights === 1 ? "" : "s"}
                </p>
                {booking.notes ? <p className="mt-2 text-sm text-muted">{booking.notes}</p> : null}
              </div>
              <div className="text-right">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[booking.status]}`}>
                  {booking.status}
                </span>
                <p className="mt-3 text-lg font-semibold text-navy">{formatRwf(booking.totalPrice)}</p>
              </div>
            </div>
            {booking.status === "PENDING" ? (
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => changeStatus(booking.id, "CONFIRMED")}
                  className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => changeStatus(booking.id, "CANCELLED")}
                  className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600"
                >
                  Cancel
                </button>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
