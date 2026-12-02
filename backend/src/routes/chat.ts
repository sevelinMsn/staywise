import { Router } from "express";
import { generateGeminiReply, isGeminiConfigured } from "../lib/gemini";
import { prisma } from "../lib/prisma";
import { formatAccommodation } from "../utils/format";

const router = Router();

router.post("/", async (req, res) => {
  const message = String(req.body.message || "").trim();

  if (!message) {
    return res.status(400).json({ message: "A question is required." });
  }

  if (!isGeminiConfigured()) {
    return res.status(503).json({
      message: "ASK AI is unavailable. Set GEMINI_API_KEY in the backend environment.",
    });
  }

  try {
    const accommodations = await prisma.accommodation.findMany({
      include: {
        facilities: { orderBy: { name: "asc" } },
        tenant: { select: { id: true, name: true, location: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const catalog = accommodations.map((item) => {
      const formatted = formatAccommodation(item);
      return {
        id: formatted.id,
        name: formatted.name,
        type: formatted.type,
        location: formatted.location,
        pricePerNightRWF: formatted.pricePerNight,
        rating: formatted.rating,
        description: formatted.description,
        facilities: formatted.facilities.map((facility) => facility.name),
        landlord: formatted.tenant?.name || null,
        link: `/accommodations/${formatted.id}`,
      };
    });

    const systemInstruction = [
      "You are ASK AI for an academic Rwanda hotel and guest house recommendation system.",
      "Answer ONLY using the live accommodation catalog provided in the user message.",
      "All prices are in Rwandan Francs (RWF). Prefer clear, helpful recommendations.",
      "If nothing in the catalog matches, say so honestly. Do not invent hotels or prices.",
      "Keep answers concise. When suggesting stays, include name, location, price per night in RWF, and why it fits.",
      "For EVERY recommended stay, include a markdown link using the exact link field from the catalog, like: [View listing](/accommodations/ID).",
      "Do not invent URLs. Only use the link values from the catalog.",
    ].join(" ");

    const userMessage = [
      `User question: ${message}`,
      "",
      `Live accommodation catalog (${catalog.length} listings):`,
      JSON.stringify(catalog, null, 2),
    ].join("\n");

    const reply = await generateGeminiReply({ systemInstruction, userMessage });

    const linkedIds = new Set(
      [...reply.matchAll(/\/accommodations\/([a-f0-9-]{36})/gi)].map((match) => match[1])
    );
    const suggestions = catalog
      .filter((item) => linkedIds.has(item.id))
      .map((item) => ({
        id: item.id,
        name: item.name,
        location: item.location,
        pricePerNightRWF: item.pricePerNightRWF,
        link: item.link,
      }));

    return res.json({ reply, suggestions });
  } catch (error) {
    console.error("ASK AI failed:", error);
    return res.status(502).json({
      message: error instanceof Error ? error.message : "ASK AI could not answer right now.",
    });
  }
});

export default router;
