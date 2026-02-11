/* ── Validation helpers for note fields ── */

interface ValidationError {
  error: string;
}

/**
 * Validate fields for creating a note.
 * Returns an error object if invalid, or null if valid.
 */
export function validateCreateNote(body: any): ValidationError | null {
  // title is required
  if (body.title === undefined || body.title === null) {
    return { error: "Title is required" };
  }

  if (typeof body.title !== "string") {
    return { error: "Title must be a string" };
  }

  const trimmedTitle = body.title.trim();

  if (trimmedTitle.length === 0) {
    return { error: "Title cannot be empty" };
  }

  if (trimmedTitle.length > 80) {
    return { error: "Title must be at most 80 characters" };
  }

  // body is optional, but if provided must be a string and max 500 chars
  if (body.body !== undefined && body.body !== null) {
    if (typeof body.body !== "string") {
      return { error: "Body must be a string" };
    }
    if (body.body.length > 500) {
      return { error: "Body must be at most 500 characters" };
    }
  }

  return null;
}

/**
 * Validate fields for updating a note (partial update).
 * At least one updatable field (title or body) must be present.
 * Returns an error object if invalid, or null if valid.
 */
export function validateUpdateNote(body: any): ValidationError | null {
  const hasTitle = body.title !== undefined;
  const hasBody = body.body !== undefined;

  if (!hasTitle && !hasBody) {
    return { error: "Request body must contain at least one updatable field (title or body)" };
  }

  if (hasTitle) {
    if (typeof body.title !== "string") {
      return { error: "Title must be a string" };
    }

    const trimmedTitle = body.title.trim();

    if (trimmedTitle.length === 0) {
      return { error: "Title cannot be empty" };
    }

    if (trimmedTitle.length > 80) {
      return { error: "Title must be at most 80 characters" };
    }
  }

  if (hasBody) {
    if (body.body !== null && typeof body.body !== "string") {
      return { error: "Body must be a string" };
    }
    if (typeof body.body === "string" && body.body.length > 500) {
      return { error: "Body must be at most 500 characters" };
    }
  }

  return null;
}
