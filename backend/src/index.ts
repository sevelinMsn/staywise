import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import accommodationRoutes from "./routes/accommodations";
import facilityRoutes from "./routes/facilities";
import recommendationRoutes from "./routes/recommendations";
import chatRoutes from "./routes/chat";
import tenantRoutes from "./routes/tenants";
import bookingRoutes from "./routes/bookings";

const app = express();
const port = Number(process.env.PORT) || 4100;
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:3000";

app.use(cors({ origin: [clientOrigin, "http://localhost:3000", "http://localhost:3001"] }));
app.use(express.json());
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", project: "StayWise API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/accommodations", accommodationRoutes);
app.use("/api/facilities", facilityRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/tenants", tenantRoutes);
app.use("/api/bookings", bookingRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found." });
});

const server = app.listen(port, "0.0.0.0", () => {
  console.log(`StayWise API running on http://localhost:${port}`);
});

server.on("error", (error) => {
  console.error("API server error:", error);
});
