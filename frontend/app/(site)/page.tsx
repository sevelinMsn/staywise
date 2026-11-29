"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import AccommodationCard from "@/components/AccommodationCard";
import { fetchAccommodations } from "@/lib/api";
import { Accommodation } from "@/lib/types";

export default function HomePage() {
  const [listings, setListings] = useState<Accommodation[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAccommodations()
      .then((data) => setListings(data.accommodations))
      .catch((err) => setError(err.message));
  }, []);

  const featured = [...listings].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const recommended = [...listings]
    .sort((a, b) => a.pricePerNight - b.pricePerNight)
    .slice(0, 3);

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pt-4 md:px-6">
        <div className="relative overflow-hidden rounded-[28px]">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=80"
            alt="Resort pool"
            className="h-[460px] w-full object-cover md:h-[520px]"
          />
          <div className="absolute inset-0 bg-navy/45" />
          <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12">
            <h1 className="max-w-xl text-4xl font-semibold leading-tight text-white md:text-5xl">
              Book Your Dream Stay at the Best Prices
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/90 md:text-base">
              Find hotels and guest houses that match your location, budget, and
              preferred facilities. A simple recommendation system for smarter travel decisions.
            </p>
          </div>
          <div className="absolute inset-x-10 bottom-5 hidden md:block">
            <SearchBar />
          </div>
        </div>
        <div className="mt-4 md:hidden">
          <SearchBar />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-navy">Popular Hotels</h2>
          <div className="mx-auto mt-2 h-0.5 w-16 bg-primary" />
        </div>
        {error ? <p className="mt-8 text-center text-sm text-red-600">{error}</p> : null}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((item) => (
            <AccommodationCard key={item.id} accommodation={item} variant="overlay" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-navy">Recommended for budget stays</h2>
            <p className="mt-1 text-sm text-muted">Affordable listings to help you get started.</p>
          </div>
          <Link href="/recommendations" className="text-sm font-medium text-primary">
            Get personalised matches
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {recommended.map((item) => (
            <AccommodationCard key={item.id} accommodation={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
