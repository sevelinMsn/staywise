import { Router } from "express";
import { prisma } from "../lib/prisma";
import { scoreAccommodation } from "../utils/recommend";

const router = Router();

router.post("/", async (req, res) => {
  const location = String(req.body.location || "").trim();
  const budget = Number(req.body.budget);
  const facilities = Array.isArray(req.body.facilities)
    ? req.body.facilities.map((item: unknown) => String(item).trim()).filter(Boolean)
    : [];
  const type = req.body.type === "HOTEL" || req.body.type === "GUEST_HOUSE" ? req.body.type : undefined;

  if (!location) {
    return res.status(400).json({ message: "Preferred location is required." });
  }

  if (Number.isNaN(budget) || budget <= 0) {
    return res.status(400).json({ message: "Budget must be a number greater than 0." });
  }

  const accommodations = await prisma.accommodation.findMany({
    where: type ? { type } : undefined,
    include: {
      facilities: { orderBy: { name: "asc" } },
      tenant: { select: { id: true, name: true, location: true } },
    },
  });

  const results = accommodations
    .map((accommodation) =>
      scoreAccommodation(accommodation, { location, budget, facilities, type })
    )
    .sort((a, b) => b.matchScore - a.matchScore);

  return res.json({
    preferences: { location, budget, facilities, type: type || null },
    count: results.length,
    results,
  });
});

export default router;
