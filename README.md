# Widget Dashboard — NovoLogic Home Task

A single-page dashboard where users can **drag & drop widgets** and **configure widget settings**. Layout and settings **persist after page refresh or re-login** via backend APIs (no database; in-memory/JSON file storage).

---

## Tech Stack

| Layer    | Stack                          |
|----------|---------------------------------|
| Frontend | **Next.js 14** (App Router), React 18, TypeScript, Tailwind CSS, @dnd-kit (drag & drop) |
| Backend  | **NestJS**, JWT auth, in-memory + **local JSON file** storage (no database) |

---

## What’s Included

- **One page**: Login → Dashboard (widgets only).
- **Two widget types**: **Text Widget** (title, content, font size, colors), **Counter Widget** (value, min/max/step, color, +/-).
- **Reordering**: Drag widgets to reorder; order is saved via API.
- **Settings panel**: Click gear icon on a widget to edit its settings; changes apply immediately and are persisted.
- **Persistence**: All widget layout and settings are stored by the NestJS backend (JSON files under `backend/data/`). No database.

---

## Project Structure

```
novologic-home-task/
├── backend/          # NestJS API
│   ├── data/         # users.json, widgets.json (persistence)
│   └── src/
│       ├── modules/
│       │   ├── auth/       # POST /api/auth/login (mock auth)
│       │   └── widgets/    # GET/PUT/POST/DELETE /api/widgets
│       └── framework/      # JWT guard, storage service, interceptors
├── frontend/         # Next.js app
│   └── src/
│       ├── app/            # Layout, page, providers
│       ├── components/     # Dashboard, widgets, auth, layout, UI
│       ├── contexts/       # AuthContext, WidgetContext
│       └── lib/            # API client (auth + widgets)
└── readme.md
```

---

## Backend APIs (NestJS)

Base URL: `http://localhost:3000/api` (or set `PORT` / `NEXT_PUBLIC_API_URL` as needed).

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST   | `/auth/login` | No  | Mock login. Body: `{ "email": string, "pin": string }`. Returns `{ user, accessToken }`. |
| GET    | `/widgets`   | JWT | Get current user’s widgets. |
| PUT    | `/widgets`    | JWT | Replace all widgets. Body: `{ "widgets": Widget[] }`. |
| PUT    | `/widgets/reorder` | JWT | Reorder by ID list. Body: `{ "widgetIds": string[] }`. |
| PUT    | `/widgets/:id/settings` | JWT | Update one widget’s settings. Body: `{ "settings": Partial<...> }`. |
| POST   | `/widgets/:id/counter` | JWT | Increment/decrement. Body: `{ "action": "increment" \| "decrement" }`. |
| POST   | `/widgets`    | JWT | Add widget. Body: `{ "type": "text" \| "counter" }`. |
| DELETE | `/widgets/:id`| JWT | Remove widget. |

All protected routes require header: `Authorization: Bearer <accessToken>`.

---

## How to Run

### 1. Backend (NestJS)

```bash
cd backend
pnpm install
pnpm run start:dev
```

- Runs at **http://localhost:3000** by default.
- API prefix: **/api** (e.g. `http://localhost:3000/api/auth/login`, `http://localhost:3000/api/widgets`).
- Persistence: `backend/data/users.json` and `backend/data/widgets.json` (created automatically).

### 2. Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

- Runs at **http://localhost:3000** by default (Next.js). To avoid port clash with the backend, either:
  - Run backend on another port, e.g. `PORT=3001 pnpm run start:dev` in `backend`, and point the frontend to it (see below), or  
  - Run frontend on another port, e.g. `npm run dev -- -p 3001`.

**Point frontend to backend:**

- If the backend is on **3001**: create `frontend/.env.local` with:
  ```env
  NEXT_PUBLIC_API_URL=http://localhost:3001/api
  ```
- If both use 3000, run the backend on 3001 as above and set `NEXT_PUBLIC_API_URL` to `http://localhost:3001/api`.

### 3. Demo login

- **Email:** `demo@example.com`  
- **PIN:** `123456`  

(Any valid email format + 6-digit PIN works for mock auth.)

---

## Flow for Reviewers

1. **Login** → `POST /api/auth/login` with `{ email, pin }` → receive JWT; frontend stores token and user, then shows the dashboard.
2. **Dashboard** → `GET /api/widgets` with `Authorization: Bearer <token>` → load widgets; drag to reorder (calls `PUT /api/widgets/reorder`); open settings → edit → `PUT /api/widgets/:id/settings`.
3. **Persistence** → Refresh or log out and log back in; layout and settings come from the backend (JSON files), so the same layout and settings are restored.

---

## Design Notes

- **Clean separation**: Backend handles auth (JWT), validation, and storage; frontend handles UI, drag-and-drop, and settings panel.
- **Component design**: Reusable widget components (Text, Counter), shared API client, Auth + Widget contexts for state.
- **Frontend–backend contract**: Types aligned with backend DTOs; API client normalizes response shape and handles 401 (clears auth and returns to login).
- **No database**: All data lives in `backend/data/*.json` via `StorageService` (read/write on each change).

---

## Evaluation Focus (from task)

- Clean code  
- Component design  
- Frontend–backend integration  
- Practical problem-solving  

This README is intended so a reviewer can quickly understand scope, run the app, and verify behavior end-to-end.
