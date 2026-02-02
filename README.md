# Client Notes (Thin End-to-End)

A small “Client Notes” feature for internal advisors: view and add notes for a specific client, with a simple mock authorization check (user must be “assigned” to the client).

## What’s Implemented

- **Data model (conceptual)**
  - **Client**: `id`, `name`
  - **Note**: `id`, `clientId`, `authorId`, `content`, `createdAt`
- **Backend (NestJS, TypeScript)**
  - `GET /clients` – list clients
  - `GET /clients/:clientId/notes` – list notes for a client
  - `POST /clients/:clientId/notes` – add a note (body: `{ "content": "..." }`)
  - **Authorization**: `AssignedClientGuard` ensures the caller is “assigned” to the client. Identity is passed via header `X-Author-Id` (or `authorId` in POST body). Assignments are mocked in `src/data/store.ts`.
  - In-memory store (no DB); brief comments indicate where you’d plug in a real DB and auth.
- **Frontend (React + TypeScript, Vite)**
  - Client dropdown, list of notes for the selected client, form to add a note.
  - API calls use `X-Author-Id: advisor-1` (mock auth). Advisor-1 is assigned to `client-1` and `client-2`; selecting `client-3` yields a 403 “not assigned” (try switching mock user in `frontend/src/services/api.ts` to `advisor-2` to see notes for client-3).

## How to Run

**Prerequisites:** Node.js 18+.

1. **Backend**
   ```bash
   cd backend
   npm install
   npm run start:dev
   ```
   API runs at `http://localhost:3000`.

2. **Frontend** (separate terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   UI runs at `http://localhost:5173` and proxies `/api` to the backend.

3. **Try it**
   - Open `http://localhost:5173`, pick a client, view notes, add a note.
   - To see “not assigned”: in `frontend/src/services/api.ts` change `getAuthorId()` to return `'advisor-1'` and select “Initech Ltd” (client-3), or ensure the mock user is not in `advisorClientAssignments` for that client.

## Project Structure

```
backend/
  src/
    main.ts              # Bootstrap
    app.module.ts
    types/entities.ts    # Client, Note
    data/store.ts        # In-memory data + mock assignments
    clients/             # ClientsModule (list clients)
    notes/               # NotesModule (list/create notes, DTOs)
    guards/              # AssignedClientGuard (mock authz)
frontend/
  src/
    main.tsx, App.tsx
    types/index.ts
    services/api.ts      # fetchClients, fetchNotes, createNote
    components/          # ClientSelector, NoteList, AddNoteForm
```

## What I’d Do Next (With More Time)

- **Auth**: Replace `X-Author-Id` with real auth (e.g. JWT/session), resolve `authorId` on the server from token/context.
- **DB**: Swap in-memory store for a DB (e.g. PostgreSQL + TypeORM or Prisma), add migrations and proper repositories.
- **Assignments**: Store advisor–client assignments in DB; use them in the guard (or a dedicated permissions service).
- **Validation**: Use `class-validator`/`class-transformer` for DTOs and sanitize note content.
- **Tests**: Unit tests for `NotesService` and `AssignedClientGuard`; integration tests for API; optional frontend tests for components and API layer.
- **UX**: Loading/error states per section, optimistic updates, and (if needed) pagination for notes.
