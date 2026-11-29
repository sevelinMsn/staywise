"use client";

import { FormEvent, useState } from "react";
import { Facility, Tenant } from "@/lib/types";

export type AccommodationFormValues = {
  name: string;
  description: string;
  location: string;
  pricePerNight: string;
  type: "HOTEL" | "GUEST_HOUSE";
  imageUrl: string;
  rating: string;
  facilities: string[];
  tenantId?: string;
};

type Props = {
  initialValues: AccommodationFormValues;
  facilities: Facility[];
  tenants?: Tenant[];
  submitLabel: string;
  onSubmit: (values: AccommodationFormValues) => Promise<void>;
};

export default function AccommodationForm({
  initialValues,
  facilities,
  tenants,
  submitLabel,
  onSubmit,
}: Props) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function toggleFacility(name: string) {
    setValues((current) => ({
      ...current,
      facilities: current.facilities.includes(name)
        ? current.facilities.filter((item) => item !== name)
        : [...current.facilities, name],
    }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      await onSubmit(values);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the listing.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      ) : null}

      <label className="block text-sm font-medium text-navy">
        Name
        <input
          required
          value={values.name}
          onChange={(event) => setValues({ ...values, name: event.target.value })}
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>

      {tenants?.length ? (
        <label className="block text-sm font-medium text-navy">
          Tenant / owner
          <select
            required
            value={values.tenantId || ""}
            onChange={(event) => setValues({ ...values, tenantId: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          >
            <option value="">Select tenant</option>
            {tenants.map((tenant) => (
              <option key={tenant.id} value={tenant.id}>
                {tenant.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      <label className="block text-sm font-medium text-navy">
        Location
        <input
          required
          value={values.location}
          onChange={(event) => setValues({ ...values, location: event.target.value })}
          placeholder="Kigali, Rwanda"
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>

      <label className="block text-sm font-medium text-navy">
        Description
        <textarea
          required
          rows={4}
          value={values.description}
          onChange={(event) => setValues({ ...values, description: event.target.value })}
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="block text-sm font-medium text-navy">
          Price per night (RWF)
          <input
            required
            type="number"
            min={1}
            value={values.pricePerNight}
            onChange={(event) => setValues({ ...values, pricePerNight: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          Type
          <select
            value={values.type}
            onChange={(event) =>
              setValues({ ...values, type: event.target.value as "HOTEL" | "GUEST_HOUSE" })
            }
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          >
            <option value="HOTEL">Hotel</option>
            <option value="GUEST_HOUSE">Guest house</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          Rating
          <input
            type="number"
            min={0}
            max={5}
            step={0.1}
            value={values.rating}
            onChange={(event) => setValues({ ...values, rating: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
      </div>

      <label className="block text-sm font-medium text-navy">
        Image URL
        <input
          required
          value={values.imageUrl}
          onChange={(event) => setValues({ ...values, imageUrl: event.target.value })}
          placeholder="https://images.unsplash.com/..."
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
        />
      </label>

      <div>
        <p className="text-sm font-medium text-navy">Facilities</p>
        <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-3">
          {facilities.map((facility) => (
            <label key={facility.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={values.facilities.includes(facility.name)}
                onChange={() => toggleFacility(facility.name)}
              />
              {facility.name}
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
