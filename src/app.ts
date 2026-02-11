import express from "express";
import authRoutes from "./routes/auth.routes";
import notesRoutes from "./routes/notes.routes";
import healthRoutes from "./routes/health.routes";
import { authMiddleware } from "./middleware/auth.middleware";

const app = express();

/* ── Global middleware ── */
app.use(express.json());

/* ── Routes ── */
app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/notes", authMiddleware, notesRoutes);

export default app;
