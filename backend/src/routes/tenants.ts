import { Router } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";
import { requireAdmin } from "../middleware/auth";
import { formatTenant } from "../utils/format";

const router = Router();

router.use(requireAdmin);

router.get("/", async (_req, res) => {
  const tenants = await prisma.tenant.findMany({
    include: {
      _count: { select: { accommodations: true, users: true } },
      users: { select: { name: true, email: true }, take: 1 },
    },
    orderBy: { createdAt: "desc" },
  });

  return res.json({ count: tenants.length, tenants: tenants.map(formatTenant) });
});

router.get("/:id", async (req, res) => {
  const tenant = await prisma.tenant.findUnique({
    where: { id: req.params.id },
    include: {
      _count: { select: { accommodations: true, users: true } },
      users: { select: { name: true, email: true }, take: 1 },
    },
  });

  if (!tenant) {
    return res.status(404).json({ message: "Tenant not found." });
  }

  return res.json({ tenant: formatTenant(tenant) });
});

router.post("/", async (req, res) => {
  const payload = validateOnboard(req.body);

  if ("error" in payload) {
    return res.status(400).json({ message: payload.error });
  }

  const existingUser = await prisma.user.findUnique({ where: { email: payload.ownerEmail } });
  if (existingUser) {
    return res.status(400).json({ message: "A user with that login email already exists." });
  }

  const password = await bcrypt.hash(payload.password, 10);

  const tenant = await prisma.tenant.create({
    data: {
      name: payload.name,
      contactEmail: payload.contactEmail,
      phone: payload.phone,
      location: payload.location,
      users: {
        create: {
          name: payload.ownerName,
          email: payload.ownerEmail,
          password,
          role: "TENANT",
        },
      },
    },
    include: {
      _count: { select: { accommodations: true, users: true } },
      users: { select: { name: true, email: true }, take: 1 },
    },
  });

  return res.status(201).json({ tenant: formatTenant(tenant) });
});

router.put("/:id", async (req, res) => {
  const existing = await prisma.tenant.findUnique({ where: { id: req.params.id } });
  if (!existing) {
    return res.status(404).json({ message: "Tenant not found." });
  }

  const name = String(req.body.name || "").trim();
  const contactEmail = String(req.body.contactEmail || "").trim().toLowerCase();
  const phone = String(req.body.phone || "").trim() || null;
  const location = String(req.body.location || "").trim() || null;

  if (!name) return res.status(400).json({ message: "Tenant name is required." });
  if (!contactEmail) return res.status(400).json({ message: "Contact email is required." });

  const tenant = await prisma.tenant.update({
    where: { id: req.params.id },
    data: { name, contactEmail, phone, location },
    include: {
      _count: { select: { accommodations: true, users: true } },
      users: { select: { name: true, email: true }, take: 1 },
    },
  });

  return res.json({ tenant: formatTenant(tenant) });
});

router.delete("/:id", async (req, res) => {
  const existing = await prisma.tenant.findUnique({ where: { id: req.params.id } });
  if (!existing) {
    return res.status(404).json({ message: "Tenant not found." });
  }

  await prisma.tenant.delete({ where: { id: req.params.id } });
  return res.json({ message: "Tenant and their listings were removed." });
});

function validateOnboard(body: Record<string, unknown>) {
  const name = String(body.name || "").trim();
  const contactEmail = String(body.contactEmail || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim() || null;
  const location = String(body.location || "").trim() || null;
  const ownerName = String(body.ownerName || "").trim();
  const ownerEmail = String(body.ownerEmail || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!name) return { error: "Business / tenant name is required." };
  if (!contactEmail) return { error: "Contact email is required." };
  if (!ownerName) return { error: "Owner name is required." };
  if (!ownerEmail) return { error: "Owner login email is required." };
  if (password.length < 6) return { error: "Password must be at least 6 characters." };

  return { name, contactEmail, phone, location, ownerName, ownerEmail, password };
}

export default router;
