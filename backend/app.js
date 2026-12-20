import cors from "cors";
import express from "express";
import helmet from "helmet";
import contactRoutes from "./routes/contactRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const app = express();
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
if (process.env.NODE_ENV === "production") app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("This origin is not allowed by the CORS policy."));
  },
}));
app.use(express.json({ limit: "10kb" }));
app.use("/api/contact", contactRoutes);
app.use("/api/projects", projectRoutes);
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "portfolio-api" });
});
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
