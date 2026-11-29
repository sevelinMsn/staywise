import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { formatRwf } from "@/lib/money";
import { Accommodation } from "@/lib/types";

type Props = {
  accommodation: Accommodation;
  variant?: "overlay" | "listing";
  matchScore?: number;
};

export default function AccommodationCard({
  accommodation,
  variant = "listing",
  matchScore,
}: Props) {
  if (variant === "overlay") {
    return (
      <Link
        href={`/accommodations/${accommodation.id}`}
        className="group relative block overflow-hidden rounded-2xl border border-line"
      >
        <img
          src={accommodation.imageUrl}
          alt={accommodation.name}
          className="h-72 w-full object-cover"
        />
        <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
          {formatRwf(accommodation.pricePerNight)}/Night
        </span>
        <div className="absolute inset-x-3 bottom-3 rounded-xl bg-navy/80 px-4 py-3 text-white">
          <p className="font-semibold">{accommodation.name}</p>
          <div className="mt-1 flex items-center justify-between text-xs">
            <span className="text-white/80">{accommodation.location}</span>
            <span className="flex items-center gap-1 text-accent">
              <Star size={12} fill="currentColor" />
              {accommodation.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/accommodations/${accommodation.id}`}
      className="overflow-hidden rounded-2xl border border-line bg-white"
    >
      <div className="relative">
        <img
          src={accommodation.imageUrl}
          alt={accommodation.name}
          className="h-52 w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-navy px-2.5 py-1 text-[11px] font-medium text-white">
          {accommodation.type === "HOTEL" ? "Hotel" : "Guest House"}
        </span>
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-navy">
          <Star size={12} className="text-accent" fill="currentColor" />
          {accommodation.rating.toFixed(1)}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-navy">{accommodation.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted">
              <MapPin size={14} />
              {accommodation.location}
            </p>
          </div>
          <p className="text-right">
            <span className="block text-lg font-semibold text-navy">
              {formatRwf(accommodation.pricePerNight)}
            </span>
            <span className="text-xs text-muted">/ night</span>
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
          {accommodation.facilities.slice(0, 3).map((facility) => (
            <span key={facility.id} className="rounded-full bg-page px-2.5 py-1">
              {facility.name}
            </span>
          ))}
        </div>
        {matchScore !== undefined ? (
          <p className="mt-3 text-sm font-medium text-secondary">
            Match score: {matchScore}/100
          </p>
        ) : null}
      </div>
    </Link>
  );
}
