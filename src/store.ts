import { Note } from "./types";

/* ── In-memory data stores ── */

// Maps fake token → userId
const tokens: Map<string, string> = new Map();

// All notes (flat list; filtered by userId at query time)
const notes: Note[] = [];

/* ── Token helpers ── */

export function addToken(token: string, userId: string): void {
  tokens.set(token, userId);
}

export function getUserByToken(token: string): string | undefined {
  return tokens.get(token);
}

/* ── Note helpers ── */

export function addNote(note: Note): void {
  notes.push(note);
}

export function getNotesByUser(userId: string): Note[] {
  return notes
    .filter((n) => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getNoteById(id: string): Note | undefined {
  return notes.find((n) => n.id === id);
}

export function updateNote(
  id: string,
  fields: Partial<Pick<Note, "title" | "body">>
): Note | undefined {
  const note = notes.find((n) => n.id === id);
  if (!note) return undefined;

  if (fields.title !== undefined) note.title = fields.title;
  if (fields.body !== undefined) note.body = fields.body;
  note.updatedAt = new Date().toISOString();

  return note;
}

export function deleteNote(id: string): boolean {
  const idx = notes.findIndex((n) => n.id === id);
  if (idx === -1) return false;
  notes.splice(idx, 1);
  return true;
}
