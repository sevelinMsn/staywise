"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Wallet, Building2, Search } from "lucide-react";

export default function SearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [type, setType] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (budget) params.set("maxPrice", budget);
    if (type) params.set("type", type);
    router.push(`/explore?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto grid w-full max-w-4xl gap-3 rounded-2xl bg-white/95 p-4 md:grid-cols-[1.2fr_1fr_1fr_auto]"
    >
      <label className="flex items-center gap-3 rounded-xl bg-page px-4 py-3">
        <MapPin size={18} className="text-primary" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-navy">Location</span>
          <input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Kigali, Musanze, Rubavu..."
            className="w-full bg-transparent text-sm text-navy placeholder:text-muted"
          />
        </span>
      </label>
      <label className="flex items-center gap-3 rounded-xl bg-page px-4 py-3">
        <Wallet size={18} className="text-primary" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-navy">Max budget (RWF)</span>
          <input
            type="number"
            min={1}
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            placeholder="150000"
            className="w-full bg-transparent text-sm text-navy placeholder:text-muted"
          />
        </span>
      </label>
      <label className="flex items-center gap-3 rounded-xl bg-page px-4 py-3">
        <Building2 size={18} className="text-primary" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-navy">Type</span>
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="w-full bg-transparent text-sm text-navy"
          >
            <option value="">Any type</option>
            <option value="HOTEL">Hotel</option>
            <option value="GUEST_HOUSE">Guest house</option>
          </select>
        </span>
      </label>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
      >
        <Search size={16} />
        Find Stay
      </button>
    </form>
  );
}
