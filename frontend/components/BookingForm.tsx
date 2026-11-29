"use client";

import { FormEvent, useMemo, useState } from "react";
import { createBooking } from "@/lib/api";
import { formatRwf } from "@/lib/money";
import { Accommodation } from "@/lib/types";

type Props = {
  accommodation: Accommodation;
};

export default function BookingForm({ accommodation }: Props) {
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const value = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return value > 0 ? value : 0;
  }, [checkIn, checkOut]);

  const total = nights * accommodation.pricePerNight;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      await createBooking({
        accommodationId: accommodation.id,
        guestName,
        guestEmail,
        guestPhone,
        checkIn,
        checkOut,
        guests: Number(guests),
        notes,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not complete the booking.");
    } finally {
      setSaving(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-line bg-white p-6">
        <h2 className="text-lg font-semibold text-navy">Booking requested</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          Your request was sent to {accommodation.tenant?.name || "the property owner"}.
          A confirmation email was also sent to the address you provided (when Mailjet is configured).
          They will confirm or decline it. No payment is taken on this site.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-white p-6">
      <h2 className="text-lg font-semibold text-navy">Book this stay</h2>
      <p className="mt-1 text-sm text-muted">{formatRwf(accommodation.pricePerNight)} per night</p>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

      <label className="mt-4 block text-sm font-medium text-navy">
        Full name
        <input
          required
          value={guestName}
          onChange={(event) => setGuestName(event.target.value)}
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>
      <label className="mt-3 block text-sm font-medium text-navy">
        Email
        <input
          required
          type="email"
          value={guestEmail}
          onChange={(event) => setGuestEmail(event.target.value)}
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>
      <label className="mt-3 block text-sm font-medium text-navy">
        Phone
        <input
          required
          value={guestPhone}
          onChange={(event) => setGuestPhone(event.target.value)}
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium text-navy">
          Check in
          <input
            required
            type="date"
            value={checkIn}
            onChange={(event) => setCheckIn(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          Check out
          <input
            required
            type="date"
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
      </div>
      <label className="mt-3 block text-sm font-medium text-navy">
        Guests
        <input
          required
          type="number"
          min={1}
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>
      <label className="mt-3 block text-sm font-medium text-navy">
        Notes
        <textarea
          rows={3}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>
      {nights > 0 ? (
        <p className="mt-4 text-sm font-medium text-navy">
          {nights} night{nights === 1 ? "" : "s"} · {formatRwf(total)}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={saving}
        className="mt-5 w-full rounded-xl bg-navy py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {saving ? "Sending request..." : "Request to book"}
      </button>
      <p className="mt-3 text-xs text-muted">This is a booking request. No online payment is processed.</p>
    </form>
  );
}
