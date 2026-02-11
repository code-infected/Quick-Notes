import { Router, Request, Response } from "express";

const router = Router();

/**
 * GET /health
 * Simple health-check endpoint.
 */
router.get("/", (_req: Request, res: Response): void => {
  res.status(200).json({ status: "ok" });
});

export default router;
