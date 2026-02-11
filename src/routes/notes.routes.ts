import { Router, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { AuthRequest } from "../types";
import {
  addNote,
  getNotesByUser,
  getNoteById,
  updateNote,
  deleteNote,
} from "../store";
import { validateCreateNote, validateUpdateNote } from "../utils/validation";

const router = Router();

/**
 * POST /notes
 * Create a new note for the authenticated user.
 */
router.post("/", (req: AuthRequest, res: Response): void => {
  const validationError = validateCreateNote(req.body);
  if (validationError) {
    res.status(400).json(validationError);
    return;
  }

  const now = new Date().toISOString();
  const note = {
    id: `note_${uuidv4().split("-")[0]}`,
    title: req.body.title.trim(),
    body: req.body.body ?? "",
    userId: req.userId!,
    createdAt: now,
    updatedAt: now,
  };

  addNote(note);
  res.status(201).json({
    id: note.id,
    title: note.title,
    body: note.body,
    createdAt: note.createdAt,
  });
});

/**
 * GET /notes
 * List all notes for the authenticated user (newest first).
 */
router.get("/", (req: AuthRequest, res: Response): void => {
  const userNotes = getNotesByUser(req.userId!);
  res.status(200).json(userNotes.map((n) => ({
    id: n.id,
    title: n.title,
    body: n.body,
    createdAt: n.createdAt,
    updatedAt: n.updatedAt,
  })));
});

/**
 * PATCH /notes/:id
 * Partial update a note. Ownership is enforced.
 */
router.patch("/:id", (req: AuthRequest, res: Response): void => {
  const noteId = req.params.id as string;
  const note = getNoteById(noteId);

  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }

  if (note.userId !== req.userId) {
    res.status(403).json({ error: "Forbidden: you do not own this note" });
    return;
  }

  const validationError = validateUpdateNote(req.body);
  if (validationError) {
    res.status(400).json(validationError);
    return;
  }

  const updated = updateNote(noteId, {
    title: req.body.title?.trim(),
    body: req.body.body,
  });

  res.status(200).json({
    id: updated!.id,
    title: updated!.title,
    body: updated!.body,
    createdAt: updated!.createdAt,
    updatedAt: updated!.updatedAt,
  });
});

/**
 * DELETE /notes/:id
 * Delete a note. Ownership is enforced.
 */
router.delete("/:id", (req: AuthRequest, res: Response): void => {
  const noteId = req.params.id as string;
  const note = getNoteById(noteId);

  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }

  if (note.userId !== req.userId) {
    res.status(403).json({ error: "Forbidden: you do not own this note" });
    return;
  }

  deleteNote(noteId);
  res.status(204).send();
});

export default router;
