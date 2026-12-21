import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import resourceRoutes from "./routes/resourceRoutes.js";

const app = express();
const allowedOrigin = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({ origin: allowedOrigin.split(",").map(value => value.trim()), credentials: false }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "SHE RISE API" }));
app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);

app.use((req, res) => res.status(404).json({ message: "API route not found." }));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Unexpected server error." });
});

const port = process.env.PORT || 5000;
connectDB().then(() => app.listen(port, () => console.log(`SHE RISE API running on ${port}`)))
  .catch(error => { console.error("Server startup failed:", error.message); process.exit(1); });
