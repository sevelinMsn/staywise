"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import AccommodationCard from "@/components/AccommodationCard";
import FilterSidebar from "@/components/FilterSidebar";
import { fetchAccommodations, fetchFacilities } from "@/lib/api";
import { Accommodation, Facility } from "@/lib/types";

const emptyFilters = {
  q: "",
  type: "",
  minPrice: "",
  maxPrice: "",
  facilities: [] as string[],
};

export default function ExplorePage() {
  return (
    <Suspense fallback={<p className="px-6 py-10 text-sm text-muted">Loading stays...</p>}>
      <ExploreContent />
    </Suspense>
  );
}

function ExploreContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState({
    ...emptyFilters,
    q: searchParams.get("q") || searchParams.get("location") || "",
    type: searchParams.get("type") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    facilities: searchParams.get("facilities")
      ? searchParams.get("facilities")!.split(",")
      : [],
  });
  const [listings, setListings] = useState<Accommodation[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const query = useMemo(
    () => ({
      q: filters.q,
      type: filters.type,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      facilities: filters.facilities.join(","),
    }),
    [filters]
  );

  useEffect(() => {
    fetchFacilities()
      .then((data) => setFacilities(data.facilities))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchAccommodations(query)
      .then((data) => {
        setListings(data.accommodations);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-navy">Explore accommodation</h1>
          <p className="mt-1 text-sm text-muted">
            Found {listings.length} stays based on your search
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm md:hidden"
          onClick={() => setShowFilters((value) => !value)}
        >
          <SlidersHorizontal size={16} />
          Filters
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className={showFilters ? "block" : "hidden lg:block"}>
          <FilterSidebar
            filters={filters}
            facilities={facilities}
            onChange={setFilters}
            onClear={() => setFilters(emptyFilters)}
          />
        </div>

        <div>
          {loading ? <p className="text-sm text-muted">Loading stays...</p> : null}
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          {!loading && !listings.length ? (
            <p className="rounded-2xl border border-line bg-white p-8 text-sm text-muted">
              No accommodation matches those filters. Try a wider budget or fewer facilities.
            </p>
          ) : null}
          <div className="grid gap-5 md:grid-cols-2">
            {listings.map((item) => (
              <AccommodationCard key={item.id} accommodation={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
