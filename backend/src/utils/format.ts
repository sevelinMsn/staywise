import { Accommodation, Facility, Tenant } from "../../generated/prisma/client";

type TenantSummary = Pick<Tenant, "id" | "name" | "location">;

type AccommodationWithRelations = Accommodation & {
  facilities: Facility[];
  tenant?: TenantSummary | null;
};

export function formatAccommodation(accommodation: AccommodationWithRelations) {
  return {
    id: accommodation.id,
    name: accommodation.name,
    description: accommodation.description,
    location: accommodation.location,
    pricePerNight: Number(accommodation.pricePerNight),
    type: accommodation.type,
    imageUrl: accommodation.imageUrl,
    rating: accommodation.rating,
    createdAt: accommodation.createdAt,
    tenantId: accommodation.tenantId,
    tenant: accommodation.tenant
      ? {
          id: accommodation.tenant.id,
          name: accommodation.tenant.name,
          location: accommodation.tenant.location,
        }
      : null,
    facilities: accommodation.facilities.map((facility) => ({
      id: facility.id,
      name: facility.name,
    })),
  };
}

export function formatTenant(
  tenant: Tenant & { _count?: { accommodations: number; users: number }; users?: { email: string; name: string }[] }
) {
  return {
    id: tenant.id,
    name: tenant.name,
    contactEmail: tenant.contactEmail,
    phone: tenant.phone,
    location: tenant.location,
    createdAt: tenant.createdAt,
    listingCount: tenant._count?.accommodations ?? 0,
    owner: tenant.users?.[0]
      ? { name: tenant.users[0].name, email: tenant.users[0].email }
      : null,
  };
}
