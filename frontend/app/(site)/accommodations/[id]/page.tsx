"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, MapPin, Star, Waves, Wifi, Car, UtensilsCrossed } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import { fetchAccommodation } from "@/lib/api";
import { Accommodation } from "@/lib/types";

const facilityIcons: Record<string, typeof Wifi> = {
  WiFi: Wifi,
  "Swimming Pool": Waves,
  Parking: Car,
  Restaurant: UtensilsCrossed,
};

export default function AccommodationDetailsPage() {
  const params = useParams<{ id: string }>();
  const [item, setItem] = useState<Accommodation | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAccommodation(params.id)
      .then((data) => setItem(data.accommodation))
      .catch((err) => setError(err.message));
  }, [params.id]);

  if (error) {
    return <p className="mx-auto max-w-6xl px-4 py-16 text-sm text-red-600">{error}</p>;
  }

  if (!item) {
    return <p className="mx-auto max-w-6xl px-4 py-16 text-sm text-muted">Loading details...</p>;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <Link href="/explore" className="inline-flex items-center gap-2 text-sm text-muted">
        <ArrowLeft size={16} />
        Back to search
      </Link>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="h-[380px] w-full rounded-3xl object-cover"
        />
        <div className="space-y-4">
          <BookingForm accommodation={item} />
          <Link
            href={`/recommendations?location=${encodeURIComponent(item.location)}&budget=${item.pricePerNight}`}
            className="block rounded-xl border border-line bg-white px-4 py-3 text-center text-sm font-semibold text-navy"
          >
            Find similar stays
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h1 className="text-3xl font-semibold text-navy">{item.name}</h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-muted">
            <span className="flex items-center gap-1">
              <MapPin size={15} />
              {item.location}
            </span>
            <span className="flex items-center gap-1 text-accent">
              <Star size={15} fill="currentColor" />
              {item.rating.toFixed(1)}
            </span>
            {item.tenant ? <span>Listed by {item.tenant.name}</span> : null}
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{item.description}</p>

          <h2 className="mt-8 text-xl font-semibold text-navy">Amenities</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {item.facilities.map((facility) => {
              const Icon = facilityIcons[facility.name] || Wifi;
              return (
                <div
                  key={facility.id}
                  className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 text-sm"
                >
                  <Icon size={16} className="text-secondary" />
                  {facility.name}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
