"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import AccommodationCard from "@/components/AccommodationCard";
import { fetchFacilities, fetchRecommendations } from "@/lib/api";
import { Facility, RecommendationResult } from "@/lib/types";

export default function RecommendationsPage() {
  return (
    <Suspense fallback={<p className="px-6 py-10 text-sm text-muted">Loading recommendations...</p>}>
      <RecommendationsContent />
    </Suspense>
  );
}

function RecommendationsContent() {
  const searchParams = useSearchParams();
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [budget, setBudget] = useState(searchParams.get("budget") || "");
  const [type, setType] = useState("");
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [results, setResults] = useState<RecommendationResult[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    fetchFacilities()
      .then((data) => setFacilities(data.facilities))
      .catch(() => undefined);
  }, []);

  function toggleFacility(name: string) {
    setSelectedFacilities((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name]
    );
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setHasSearched(true);

    try {
      const data = await fetchRecommendations({
        location,
        budget: Number(budget),
        facilities: selectedFacilities,
        type: type || undefined,
      });
      setResults(data.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate recommendations.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <h1 className="text-2xl font-semibold text-navy">Get recommendations</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Tell the system your preferred location, budget, and facilities. Each stay receives a
        matching score out of 100 based on location (40), budget (30), and facilities (30).
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-4 rounded-2xl border border-line bg-white p-5 md:grid-cols-2"
      >
        <label className="text-sm font-medium text-navy">
          Preferred location
          <input
            required
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Kigali"
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="text-sm font-medium text-navy">
          Budget per night (RWF)
          <input
            required
            type="number"
            min={1}
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            placeholder="150000"
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="text-sm font-medium text-navy">
          Accommodation type
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          >
            <option value="">Any type</option>
            <option value="HOTEL">Hotel</option>
            <option value="GUEST_HOUSE">Guest house</option>
          </select>
        </label>
        <div className="md:col-span-2">
          <p className="text-sm font-medium text-navy">Preferred facilities</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {facilities.map((facility) => {
              const selected = selectedFacilities.includes(facility.name);
              return (
                <button
                  key={facility.id}
                  type="button"
                  onClick={() => toggleFacility(facility.name)}
                  className={`rounded-full px-3 py-1.5 text-sm ${
                    selected ? "bg-primary text-white" : "bg-page text-navy"
                  }`}
                >
                  {facility.name}
                </button>
              );
            })}
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
        >
          {loading ? "Scoring stays..." : "Recommend stays"}
        </button>
      </form>

      {error ? <p className="mt-6 text-sm text-red-600">{error}</p> : null}

      {hasSearched && !loading ? (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-navy">Ranked results</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.map((item) => (
              <div key={item.id}>
                <AccommodationCard accommodation={item} matchScore={item.matchScore} />
                <div className="mt-2 rounded-xl bg-white px-3 py-2 text-xs text-muted">
                  Location {item.scoreBreakdown.location}/40 · Budget {item.scoreBreakdown.budget}/30 ·
                  Facilities {item.scoreBreakdown.facilities}/30
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
