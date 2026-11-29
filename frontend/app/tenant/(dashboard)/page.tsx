"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { deleteAccommodation, fetchCurrentUser, fetchMyAccommodations } from "@/lib/api";
import { formatRwf } from "@/lib/money";
import { Accommodation, AuthUser } from "@/lib/types";

export default function TenantDashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [listings, setListings] = useState<Accommodation[]>([]);
  const [error, setError] = useState("");

  function loadListings() {
    fetchMyAccommodations()
      .then((data) => setListings(data.accommodations))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    fetchCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => undefined);
    loadListings();
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Delete ${name}? This cannot be undone.`)) {
      return;
    }

    try {
      await deleteAccommodation(id);
      loadListings();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete listing.");
    }
  }

  const hotels = listings.filter((item) => item.type === "HOTEL").length;
  const guestHouses = listings.filter((item) => item.type === "GUEST_HOUSE").length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-navy">
            Hello, {user?.tenant?.name || "Tenant"}
          </h1>
          <p className="mt-1 text-sm text-muted">List and manage only your organisation&apos;s buildings.</p>
        </div>
        <Link
          href="/tenant/accommodations/new"
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          Add building
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <SummaryCard label="Your buildings" value={listings.length} />
        <SummaryCard label="Hotels" value={hotels} />
        <SummaryCard label="Guest houses" value={guestHouses} />
      </div>

      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

      <h2 className="mt-8 text-lg font-semibold text-navy">My buildings</h2>
      <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {listings.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border border-line bg-white">
            <img src={item.imageUrl} alt={item.name} className="h-40 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-navy">{item.name}</h3>
              <p className="mt-1 text-sm text-muted">{item.location}</p>
              <p className="mt-2 text-sm font-medium text-navy">
                {formatRwf(item.pricePerNight)}/night · {item.type === "HOTEL" ? "Hotel" : "Guest house"}
              </p>
              <div className="mt-4 flex gap-2">
                <Link
                  href={`/tenant/accommodations/${item.id}/edit`}
                  className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-medium"
                >
                  <Pencil size={13} />
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.name)}
                  className="inline-flex items-center gap-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600"
                >
                  <Trash2 size={13} />
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-navy">{value}</p>
    </div>
  );
}
