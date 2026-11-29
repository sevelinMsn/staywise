import { formatAccommodation } from "./format";
import { Accommodation, Facility } from "../../generated/prisma/client";

type AccommodationWithFacilities = Accommodation & { facilities: Facility[] };

export type RecommendationPreferences = {
  location: string;
  budget: number;
  facilities: string[];
  type?: "HOTEL" | "GUEST_HOUSE";
};

/**
 * Rule-based recommendation score (max 100).
 *
 * Location  — 40 points if the preferred place appears in the listing location
 * Budget    — 30 points if the nightly price is within budget
 * Facilities — 30 points based on how many preferred facilities are available
 */
export function scoreAccommodation(
  accommodation: AccommodationWithFacilities,
  preferences: RecommendationPreferences
) {
  const locationScore = scoreLocation(accommodation.location, preferences.location);
  const budgetScore = scoreBudget(Number(accommodation.pricePerNight), preferences.budget);
  const facilityScore = scoreFacilities(
    accommodation.facilities.map((facility) => facility.name),
    preferences.facilities
  );

  return {
    ...formatAccommodation(accommodation),
    matchScore: Math.round(locationScore + budgetScore + facilityScore),
    scoreBreakdown: {
      location: locationScore,
      budget: budgetScore,
      facilities: Math.round(facilityScore),
    },
  };
}

function scoreLocation(accommodationLocation: string, preferredLocation: string) {
  const listing = accommodationLocation.toLowerCase();
  const preferred = preferredLocation.trim().toLowerCase();

  if (!preferred) {
    return 20;
  }

  if (listing.includes(preferred)) {
    return 40;
  }

  const city = listing.split(",")[0].trim();
  if (preferred.includes(city) && city.length > 2) {
    return 40;
  }

  return 0;
}

function scoreBudget(price: number, budget: number) {
  if (!budget || budget <= 0) {
    return 15;
  }

  if (price <= budget) {
    return 30;
  }

  if (price <= budget * 1.2) {
    return 15;
  }

  return 0;
}

function scoreFacilities(available: string[], preferred: string[]) {
  if (!preferred.length) {
    return 15;
  }

  const availableNames = available.map((name) => name.toLowerCase());
  const matched = preferred.filter((name) =>
    availableNames.includes(name.toLowerCase())
  ).length;

  return (matched / preferred.length) * 30;
}
