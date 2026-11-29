export type AccommodationType = "HOTEL" | "GUEST_HOUSE";
export type UserRole = "ADMIN" | "TENANT";

export type Facility = {
  id: string;
  name: string;
};

export type TenantSummary = {
  id: string;
  name: string;
  location?: string | null;
};

export type Accommodation = {
  id: string;
  name: string;
  description: string;
  location: string;
  pricePerNight: number;
  type: AccommodationType;
  imageUrl: string;
  rating: number;
  createdAt: string;
  tenantId: string;
  tenant: TenantSummary | null;
  facilities: Facility[];
};

export type RecommendationResult = Accommodation & {
  matchScore: number;
  scoreBreakdown: {
    location: number;
    budget: number;
    facilities: number;
  };
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tenantId: string | null;
  tenant: TenantSummary | null;
};

export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

export type Booking = {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  notes: string | null;
  status: BookingStatus;
  nights: number;
  totalPrice: number;
  createdAt: string;
  accommodation: {
    id: string;
    name: string;
    location: string;
    imageUrl: string;
    tenantId: string;
    tenant: TenantSummary | null;
  };
};

export type Tenant = {
  id: string;
  name: string;
  contactEmail: string;
  phone: string | null;
  location: string | null;
  createdAt: string;
  listingCount: number;
  owner: { name: string; email: string } | null;
};
