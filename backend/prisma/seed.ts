import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma";
import { AccommodationType } from "../generated/prisma/client";

const facilityNames = [
  "WiFi",
  "Swimming Pool",
  "Parking",
  "Restaurant",
  "Air Conditioning",
  "Gym",
  "Spa",
  "Breakfast",
  "Conference Room",
  "Lake Access",
  "Garden",
  "Kitchen",
];

const listings: Array<{
  name: string;
  description: string;
  location: string;
  pricePerNight: number;
  type: AccommodationType;
  imageUrl: string;
  rating: number;
  facilities: string[];
  tenantKey: "kigali" | "kivu";
}> = [
  {
    name: "Kigali Heights Hotel",
    description:
      "A modern city hotel in Kigali with spacious rooms, fast WiFi, and easy access to business districts, restaurants, and conference venues.",
    location: "Kigali, Rwanda",
    pricePerNight: 120000,
    type: "HOTEL",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
    rating: 4.6,
    facilities: ["WiFi", "Swimming Pool", "Parking", "Restaurant", "Air Conditioning", "Gym", "Breakfast"],
    tenantKey: "kigali",
  },
  {
    name: "Kimironko Guest House",
    description:
      "A calm residential guest house in Kimironko with garden seating, home-cooked breakfast, and a practical base for city travellers.",
    location: "Kimironko, Kigali, Rwanda",
    pricePerNight: 45000,
    type: "GUEST_HOUSE",
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80",
    rating: 4.3,
    facilities: ["WiFi", "Parking", "Breakfast", "Garden", "Kitchen"],
    tenantKey: "kigali",
  },
  {
    name: "Musanze Volcano Lodge",
    description:
      "A comfortable hotel near Volcanoes National Park in Musanze. Ideal for gorilla-trekking travellers who want rest, meals, and early morning departures.",
    location: "Musanze, Rwanda",
    pricePerNight: 150000,
    type: "HOTEL",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80",
    rating: 4.7,
    facilities: ["WiFi", "Parking", "Restaurant", "Breakfast", "Garden", "Air Conditioning"],
    tenantKey: "kivu",
  },
  {
    name: "Huye Garden Rooms",
    description:
      "A peaceful guest house in Huye with garden views, a kitchen option, and a quiet setting for families and longer stays.",
    location: "Huye, Rwanda",
    pricePerNight: 40000,
    type: "GUEST_HOUSE",
    imageUrl: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80",
    rating: 4.1,
    facilities: ["WiFi", "Parking", "Breakfast", "Garden", "Kitchen"],
    tenantKey: "kigali",
  },
  {
    name: "Lake Kivu Serenity Resort",
    description:
      "A lakeside resort in Rubavu with pool access, spa options, and direct Lake Kivu views. Designed for weekend getaways and leisure travellers.",
    location: "Rubavu, Rwanda",
    pricePerNight: 180000,
    type: "HOTEL",
    imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80",
    rating: 4.8,
    facilities: ["WiFi", "Swimming Pool", "Restaurant", "Spa", "Lake Access", "Air Conditioning", "Breakfast"],
    tenantKey: "kivu",
  },
  {
    name: "Nyamirambo Hilltop Lodge",
    description:
      "A friendly guest house in Nyamirambo with hill views, parking, and simple rooms suited to short city visits and cultural tours.",
    location: "Nyamirambo, Kigali, Rwanda",
    pricePerNight: 55000,
    type: "GUEST_HOUSE",
    imageUrl: "https://images.unsplash.com/photo-1564501049412-61c2a308c1aa?auto=format&fit=crop&w=1400&q=80",
    rating: 4.2,
    facilities: ["WiFi", "Parking", "Breakfast", "Air Conditioning", "Kitchen"],
    tenantKey: "kigali",
  },
  {
    name: "Karongi Lakeview Hotel",
    description:
      "A scenic hotel overlooking Lake Kivu in Karongi. Guests enjoy lake access, restaurant dining, and a calm base for western Rwanda trips.",
    location: "Karongi, Rwanda",
    pricePerNight: 135000,
    type: "HOTEL",
    imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80",
    rating: 4.5,
    facilities: ["WiFi", "Restaurant", "Lake Access", "Parking", "Breakfast", "Garden"],
    tenantKey: "kivu",
  },
  {
    name: "Remera Business Inn",
    description:
      "A practical Kigali hotel near Remera with conference facilities, gym access, and rooms suited to business travellers.",
    location: "Remera, Kigali, Rwanda",
    pricePerNight: 95000,
    type: "HOTEL",
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80",
    rating: 4.0,
    facilities: ["WiFi", "Parking", "Restaurant", "Gym", "Conference Room", "Air Conditioning"],
    tenantKey: "kigali",
  },
  {
    name: "Muhanga Family Cottage",
    description:
      "A budget-friendly guest house in Muhanga with a kitchen, garden seating, and a calm residential setting for families.",
    location: "Muhanga, Rwanda",
    pricePerNight: 38000,
    type: "GUEST_HOUSE",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
    rating: 4.0,
    facilities: ["WiFi", "Parking", "Garden", "Kitchen", "Breakfast"],
    tenantKey: "kigali",
  },
  {
    name: "Gisozi Boutique Suites",
    description:
      "A boutique hotel in Gisozi with stylish rooms, a spa, and a quiet courtyard. A strong match for travellers who want comfort in Kigali.",
    location: "Gisozi, Kigali, Rwanda",
    pricePerNight: 160000,
    type: "HOTEL",
    imageUrl: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1400&q=80",
    rating: 4.5,
    facilities: ["WiFi", "Swimming Pool", "Spa", "Restaurant", "Parking", "Air Conditioning", "Breakfast"],
    tenantKey: "kigali",
  },
];

async function main() {
  await prisma.booking.deleteMany();
  await prisma.accommodation.deleteMany();
  await prisma.user.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.facility.deleteMany();

  const adminPassword = await bcrypt.hash("admin123", 10);
  const landlordPassword = await bcrypt.hash("tenant123", 10);

  await prisma.user.create({
    data: {
      name: "StayWise Admin",
      email: "admin@staywise.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  const kigali = await prisma.tenant.create({
    data: {
      name: "Kigali Hills Hospitality",
      contactEmail: "kigali@staywise.com",
      phone: "+250 788 111222",
      location: "Kigali, Rwanda",
      users: {
        create: {
          name: "Kigali Hills Landlord",
          email: "kigali@staywise.com",
          password: landlordPassword,
          role: "TENANT",
        },
      },
    },
  });

  const kivu = await prisma.tenant.create({
    data: {
      name: "Lake Kivu Stays Ltd",
      contactEmail: "kivu@staywise.com",
      phone: "+250 788 333444",
      location: "Rubavu, Rwanda",
      users: {
        create: {
          name: "Lake Kivu Landlord",
          email: "kivu@staywise.com",
          password: landlordPassword,
          role: "TENANT",
        },
      },
    },
  });

  for (const name of facilityNames) {
    await prisma.facility.create({ data: { name } });
  }

  const tenantMap = {
    kigali: kigali.id,
    kivu: kivu.id,
  };

  for (const listing of listings) {
    await prisma.accommodation.create({
      data: {
        name: listing.name,
        description: listing.description,
        location: listing.location,
        pricePerNight: listing.pricePerNight,
        type: listing.type,
        imageUrl: listing.imageUrl,
        rating: listing.rating,
        tenantId: tenantMap[listing.tenantKey],
        facilities: {
          connect: listing.facilities.map((name) => ({ name })),
        },
      },
    });
  }

  console.log("Seed complete: admin, 2 Rwanda landlords, facilities, and 10 Rwanda accommodations (RWF).");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
