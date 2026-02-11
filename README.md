# Quick Notes API

A RESTful "Quick Notes" backend built with **Node.js**, **TypeScript**, and **Express**.  

A small “Quick Notes” backend to show API design, auth, validation, and basic authorization (user ownership)

---

## How to Run

```bash
npm install
npm run dev
```

Server starts at `http://localhost:3000`. Port is configurable via `.env`.
Just add an .env file in root folder containing the variable

```bash
PORT = <port number>
```

---

## Example Requests

Below are `curl` examples covering the full API. Run them in order — each builds on the previous.

### 1. Health Check

```bash
curl http://localhost:3000/health
```

```json
{ "status": "ok" }
```

### 2. Login (get a token)

```bash
curl -X POST http://localhost:3000/auth/mock-login \
  -H "Content-Type: application/json" \
  -d '{"userId": "alice"}'
```

```json
{ "token": "a1b2c3d4-..." }
```

Use the returned token as `Bearer <token>` in all subsequent requests.

### 3. Create a Note

```bash
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title": "Shopping list", "body": "Milk, eggs"}'
```

```json
{
  "id": "note_3ac19eee",
  "title": "Shopping list",
  "body": "Milk, eggs",
  "createdAt": "2026-02-11T08:59:48.262Z"
}
```

### 4. List Notes

```bash
curl http://localhost:3000/notes \
  -H "Authorization: Bearer <token>"
```

Returns an array of the authenticated user's notes, newest first.

### 5. Update a Note

```bash
curl -X PATCH http://localhost:3000/notes/<note_id> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title": "Grocery list", "body": "Milk, eggs, bread"}'
```

```json
{
  "id": "note_3ac19eee",
  "title": "Grocery list",
  "body": "Milk, eggs, bread",
  "createdAt": "2026-02-11T08:59:48.262Z",
  "updatedAt": "2026-02-11T09:02:03.789Z"
}
```

### 6. Delete a Note

```bash
curl -X DELETE http://localhost:3000/notes/<note_id> \
  -H "Authorization: Bearer <token>"
```

Returns `204 No Content` on success.

---

## Using Postman

### 1. Health Check

- **Method**: `GET`
- **URL**:

  ```
  http://localhost:3000/health
  ```

- **Expected**: `200`

### 2. Login

- **Method**: `POST`
- **URL**:

  ```
  http://localhost:3000/auth/mock-login
  ```

- **Body** → raw → JSON:

  ```json
  { "userId": "alice" }
  ```

- **Expected**: `200`. Copy the `token` from the response.

### 3. Create a Note

- **Method**: `POST`
- **URL**:

  ```
  http://localhost:3000/notes
  ```

- **Authorization** → Bearer Token → paste your token
- **Body** → raw → JSON:

  ```json
  { "title": "Shopping list", "body": "Milk, eggs" }
  ```

- **Expected**: `201`. Note the `id` in the response.

### 4. List Notes

- **Method**: `GET`
- **URL**:

  ```
  http://localhost:3000/notes
  ```

- **Authorization** → Bearer Token → paste your token
- **Expected**: `200`

### 5. Update a Note

- **Method**: `PATCH`
- **URL**:

  ```
  http://localhost:3000/notes/<note_id>
  ```

- **Authorization** → Bearer Token → paste your token
- **Body** → raw → JSON:

  ```json
  { "title": "Grocery list", "body": "Milk, eggs, bread" }
  ```

- **Expected**: `200` with `updatedAt` field

### 6. Delete a Note

- **Method**: `DELETE`
- **URL**:

  ```
  http://localhost:3000/notes/<note_id>
  ```

- **Authorization** → Bearer Token → paste your token
- **Expected**: `204 No Content`

---

## Error Handling

All errors return JSON with an `error` field and the appropriate HTTP status:

| Scenario | Status | Example |
|---|---|---|
| Missing/invalid token | 401 | `{"error": "Invalid token"}` |
| Accessing another user's note | 403 | `{"error": "Forbidden: you do not own this note"}` |
| Note not found | 404 | `{"error": "Note not found"}` |
| Validation failure | 400 | `{"error": "Title is required"}` |
| No updatable fields in PATCH body | 400 | `{"error": "Request body must contain at least one updatable field (title or body)"}` |

---

## Project Structure

```
src/
├── index.ts                  # Entry point — loads env, starts server
├── app.ts                    # Express app — mounts middleware and routes
├── store.ts                  # In-memory data store (tokens + notes)
├── types.ts                  # TypeScript interfaces (Note, AuthRequest)
├── middleware/
│   └── auth.middleware.ts    # Bearer token validation, attaches userId
├── routes/
│   ├── auth.routes.ts        # POST /auth/mock-login
│   ├── notes.routes.ts       # CRUD: POST, GET, PATCH, DELETE /notes
│   └── health.routes.ts      # GET /health
└── utils/
    └── validation.ts         # Input validation for create/update
```

---

## Design Notes

**Stack**: Node.js + TypeScript + Express. Chose Express for its simplicity — no unnecessary abstraction for an API this size.

**Storage**: In-memory (maps and arrays). Data resets on restart. Sufficient to demonstrate the ownership logic and CRUD patterns without DB setup overhead.

**Auth**: Fake token via UUID. The middleware extracts the bearer token, resolves it to a userId, and attaches it to the request. Every note operation checks ownership against this userId.

**Validation**: Centralized in `utils/validation.ts` — keeps route handlers clean and makes the rules easy to find and modify.

**Extra feature**: `GET /health` endpoint.

**What I'd improve with more time**:

- Swap in-memory store for SQLite or PostgreSQL for persistence
- Use real JWT tokens with expiry
- Add pagination and search/filter on `GET /notes`
- Add request-level rate limiting
- Add unit and integration tests
