import { Router, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { addToken } from "../store";

const router = Router();

/**
 * POST /auth/mock-login
 * Accepts { userId: string } and returns a fake bearer token.
 */
router.post("/mock-login", (req: Request, res: Response): void => {
  const { userId } = req.body;

  if (!userId || typeof userId !== "string" || userId.trim().length === 0) {
    res.status(400).json({ error: "userId is required and must be a non-empty string" });
    return;
  }

  const token = uuidv4();
  addToken(token, userId.trim());

  res.status(200).json({ token });
});

export default router;
