"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AccommodationForm, { AccommodationFormValues } from "@/components/AccommodationForm";
import { createAccommodation, fetchFacilities, fetchTenants } from "@/lib/api";
import { Facility, Tenant } from "@/lib/types";

export default function NewAccommodationPage() {
  const router = useRouter();
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);

  useEffect(() => {
    fetchFacilities()
      .then((data) => setFacilities(data.facilities))
      .catch(() => undefined);
    fetchTenants()
      .then((data) => setTenants(data.tenants))
      .catch(() => undefined);
  }, []);

  async function handleSubmit(values: AccommodationFormValues) {
    await createAccommodation({
      ...values,
      pricePerNight: Number(values.pricePerNight),
      rating: Number(values.rating),
    });
    router.push("/admin");
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-navy">Add accommodation</h1>
      <p className="mt-1 text-sm text-muted">Assign the listing to a tenant organisation.</p>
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
            tenantId: "",
          }}
          facilities={facilities}
          tenants={tenants}
          submitLabel="Create listing"
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
