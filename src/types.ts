import { Request } from "express";

/* ── Note model ── */
export interface Note {
  id: string;
  title: string;
  body: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

/* ── Extend Express Request so middleware can attach userId ── */
export interface AuthRequest extends Request {
  userId?: string;
}
