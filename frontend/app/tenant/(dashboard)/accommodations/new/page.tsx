"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AccommodationForm, { AccommodationFormValues } from "@/components/AccommodationForm";
import { createAccommodation, fetchFacilities } from "@/lib/api";
import { Facility } from "@/lib/types";

export default function TenantNewAccommodationPage() {
  const router = useRouter();
  const [facilities, setFacilities] = useState<Facility[]>([]);

  useEffect(() => {
    fetchFacilities()
      .then((data) => setFacilities(data.facilities))
      .catch(() => undefined);
  }, []);

  async function handleSubmit(values: AccommodationFormValues) {
    await createAccommodation({
      ...values,
      pricePerNight: Number(values.pricePerNight),
      rating: Number(values.rating),
    });
    router.push("/tenant");
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-navy">Add building</h1>
      <p className="mt-1 text-sm text-muted">This listing will appear under your organisation only.</p>
      <div className="mt-6 rounded-2xl border border-line bg-white p-6">
        <AccommodationForm
          initialValues={{
            name: "",
            description: "",
            location: "",
            pricePerNight: "",
            type: "HOTEL",
            imageUrl: "",
            rating: "4",
            facilities: [],
          }}
          facilities={facilities}
          submitLabel="Publish building"
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
