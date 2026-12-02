import { Accommodation, AuthUser, Booking, BookingStatus, Facility, RecommendationResult, Tenant } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4100/api";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function getToken() {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem("staywise_token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(data.message || "Request failed.", response.status);
  }

  return data as T;
}

export function fetchAccommodations(params?: Record<string, string | number | undefined>) {
  const search = new URLSearchParams();

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        search.set(key, String(value));
      }
    });
  }

  const query = search.toString();
  return request<{ count: number; accommodations: Accommodation[] }>(
    `/accommodations${query ? `?${query}` : ""}`
  );
}

export function fetchAccommodation(id: string) {
  return request<{ accommodation: Accommodation }>(`/accommodations/${id}`);
}

export function fetchFacilities() {
  return request<{ facilities: Facility[] }>("/facilities");
}

export function createAccommodation(payload: Record<string, unknown>) {
  return request<{ accommodation: Accommodation }>("/accommodations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateAccommodation(id: string, payload: Record<string, unknown>) {
  return request<{ accommodation: Accommodation }>(`/accommodations/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteAccommodation(id: string) {
  return request<{ message: string }>(`/accommodations/${id}`, {
    method: "DELETE",
  });
}

export function fetchRecommendations(payload: {
  location: string;
  budget: number;
  facilities: string[];
  type?: string;
}) {
  return request<{
    preferences: {
      location: string;
      budget: number;
      facilities: string[];
      type: string | null;
    };
    count: number;
    results: RecommendationResult[];
  }>("/recommendations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function askAi(message: string) {
  return request<{
    reply: string;
    suggestions: Array<{
      id: string;
      name: string;
      location: string;
      pricePerNightRWF: number;
      link: string;
    }>;
  }>("/chat", {
    method: "POST",
    body: JSON.stringify({ message }),
  });
}

export function loginUser(email: string, password: string) {
  return request<{ token: string; user: AuthUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function fetchCurrentUser() {
  return request<{ user: AuthUser }>("/auth/me");
}

export function fetchMyAccommodations() {
  return request<{ count: number; accommodations: Accommodation[] }>("/accommodations/mine");
}

export function fetchTenants() {
  return request<{ count: number; tenants: Tenant[] }>("/tenants");
}

export function createTenant(payload: Record<string, unknown>) {
  return request<{ tenant: Tenant }>("/tenants", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function deleteTenant(id: string) {
  return request<{ message: string }>(`/tenants/${id}`, {
    method: "DELETE",
  });
}

export function createBooking(payload: Record<string, unknown>) {
  return request<{ booking: Booking }>("/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchBookings() {
  return request<{ count: number; bookings: Booking[] }>("/bookings");
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  return request<{ booking: Booking }>(`/bookings/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
