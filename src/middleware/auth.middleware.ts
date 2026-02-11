import { Response, NextFunction } from "express";
import { AuthRequest } from "../types";
import { getUserByToken } from "../store";

/**
 * Auth middleware — extracts Bearer token from the Authorization header,
 * validates it against the token store, and attaches userId to the request.
 */
export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid authorization token" });
    return;
  }

  const token = authHeader.slice(7); // strip "Bearer "

  const userId = getUserByToken(token);
  if (!userId) {
    res.status(401).json({ error: "Invalid token" });
    return;
  }

  req.userId = userId;
  next();
}
