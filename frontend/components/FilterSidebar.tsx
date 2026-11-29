"use client";

import { Facility } from "@/lib/types";

type Filters = {
  q: string;
  type: string;
  minPrice: string;
  maxPrice: string;
  facilities: string[];
};

type Props = {
  filters: Filters;
  facilities: Facility[];
  onChange: (filters: Filters) => void;
  onClear: () => void;
};

export default function FilterSidebar({ filters, facilities, onChange, onClear }: Props) {
  function toggleFacility(name: string) {
    const selected = filters.facilities.includes(name)
      ? filters.facilities.filter((item) => item !== name)
      : [...filters.facilities, name];
    onChange({ ...filters, facilities: selected });
  }

  return (
    <aside className="rounded-2xl border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-navy">Filter</h2>
        <button type="button" onClick={onClear} className="text-sm text-primary">
          Clear all
        </button>
      </div>

      <label className="mt-5 block">
        <span className="text-sm font-semibold text-navy">Search</span>
        <input
          value={filters.q}
          onChange={(event) => onChange({ ...filters, q: event.target.value })}
          placeholder="Name or location"
          className="mt-2 w-full rounded-xl border border-line px-3 py-2 text-sm"
        />
      </label>

      <div className="mt-5">
        <p className="text-sm font-semibold text-navy">Type of place</p>
        <div className="mt-3 space-y-2 text-sm text-navy">
          {[
            { value: "", label: "Any type" },
            { value: "HOTEL", label: "Hotel" },
            { value: "GUEST_HOUSE", label: "Guest house" },
          ].map((option) => (
            <label key={option.value} className="flex items-center gap-2">
              <input
                type="radio"
                name="type"
                checked={filters.type === option.value}
                onChange={() => onChange({ ...filters, type: option.value })}
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-sm font-semibold text-navy">Price range (RWF)</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            value={filters.minPrice}
            onChange={(event) => onChange({ ...filters, minPrice: event.target.value })}
            placeholder="Min"
            className="rounded-xl border border-line px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            value={filters.maxPrice}
            onChange={(event) => onChange({ ...filters, maxPrice: event.target.value })}
            placeholder="Max"
            className="rounded-xl border border-line px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="mt-5">
        <p className="text-sm font-semibold text-navy">Facilities</p>
        <div className="mt-3 space-y-2 text-sm text-navy">
          {facilities.map((facility) => (
            <label key={facility.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters.facilities.includes(facility.name)}
                onChange={() => toggleFacility(facility.name)}
              />
              {facility.name}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
