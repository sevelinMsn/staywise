"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import AccommodationForm, { AccommodationFormValues } from "@/components/AccommodationForm";
import { fetchAccommodation, fetchFacilities, updateAccommodation } from "@/lib/api";
import { Facility } from "@/lib/types";

export default function TenantEditAccommodationPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [initialValues, setInitialValues] = useState<AccommodationFormValues | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFacilities()
      .then((data) => setFacilities(data.facilities))
      .catch(() => undefined);

    fetchAccommodation(params.id)
      .then((data) => {
        const item = data.accommodation;
        setInitialValues({
          name: item.name,
          description: item.description,
          location: item.location,
          pricePerNight: String(item.pricePerNight),
          type: item.type,
          imageUrl: item.imageUrl,
          rating: String(item.rating),
          facilities: item.facilities.map((facility) => facility.name),
        });
      })
      .catch((err) => setError(err.message));
  }, [params.id]);

  async function handleSubmit(values: AccommodationFormValues) {
    await updateAccommodation(params.id, {
      ...values,
      pricePerNight: Number(values.pricePerNight),
      rating: Number(values.rating),
    });
    router.push("/tenant");
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  if (!initialValues) {
    return <p className="text-sm text-muted">Loading listing...</p>;
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-navy">Edit building</h1>
      <p className="mt-1 text-sm text-muted">Update your listing details and facilities.</p>
      <div className="mt-6 rounded-2xl border border-line bg-white p-6">
        <AccommodationForm
          initialValues={initialValues}
          facilities={facilities}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
