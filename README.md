# Courier Load Planner

A full-stack app for planning courier workload by day. It shows a day board (couriers × hourly slots 10:00–17:00), per-hour load and overload, unassigned orders, and supports assigning/reassigning orders via PATCH.

## What’s Done

- **Backend (NestJS)**
  - **Couriers**: `GET /couriers`, `POST /couriers` (body: `name`, `hourlyLimit`).
  - **Orders**: `POST /orders` (body: `date`, `scheduledHour`, `workUnits`, optional `courierId`), `PATCH /orders/:id/assign` (body: `courierId` string or `null`).
  - **Day view**: `GET /day-view?date=YYYY-MM-DD` — returns date, slots 10–17, couriers with `loadBySlot`, and unassigned orders.
  - Load: per courier, per hour `load = sum(workUnits)`; overload = `max(0, load - hourlyLimit)`.
  - In-memory storage behind `InMemoryStorageService`; seed data on bootstrap (couriers + orders for today).
  - Request validation via DTOs and class-validator; CORS enabled.

- **Frontend (React + Vite)**
  - **Day view**: Date selector, board (rows = couriers, columns = slots 10–17), overload indicator per cell, unassigned orders list.
  - **Add Courier** / **Add Order** modals with Zod + react-hook-form.
  - **Cell click** → order details modal with orders for that courier × hour and “Move to” (any courier or Unassigned).
  - Assign/reassign via `PATCH /orders/:id/assign`; loading and error states (toasts).

- **Data model**
  - **Courier**: `id`, `name`, `hourlyLimit`.
  - **Order**: `id`, `date` (YYYY-MM-DD), `scheduledHour` (10–17), `workUnits` (>0), `courierId` (string | null; null = unassigned).

## Tech Stack

| Layer    | Stack                                                                                                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend  | Node.js, **NestJS 11**, TypeScript, class-validator, class-transformer, uuid, in-memory storage                                                                             |
| Frontend | **React 19**, **Vite 7**, TypeScript, **Tailwind CSS 4**, **TanStack Query**, axios, react-hook-form, Zod, Base UI / shadcn-style components, react-hot-toast, Lucide icons |

## Prerequisites

- Node.js (v18+)
- npm (or yarn/pnpm)

## How to Run

### 1. Backend

```bash
cd backend
npm install
npm run start
```

API runs at **http://localhost:5555** (override with `PORT` env var).

- Dev with watch: `npm run start:dev`
- Production build: `npm run build` then `npm run start:prod`

### 2. Frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

App is at **http://localhost:5173** (or the port Vite prints).

- To point at another API: set `VITE_API_URL` (e.g. `VITE_API_URL=http://localhost:5555 npm run dev`). Default is `http://localhost:5555`.

### 3. Use the app

1. Open the frontend URL.
2. Pick a date; the board and unassigned list load for that day.
3. Use “Add Courier” / “Add Order” to create data.
4. Click a cell to see orders and “Move to” (courier or Unassigned); assign/reassign from there or from the unassigned list.

## API Summary

| Method | Path                        | Description                                                               |
| ------ | --------------------------- | ------------------------------------------------------------------------- |
| GET    | `/couriers`                 | List couriers                                                             |
| POST   | `/couriers`                 | Create courier (`name`, `hourlyLimit`)                                    |
| POST   | `/orders`                   | Create order (`date`, `scheduledHour`, `workUnits`, optional `courierId`) |
| PATCH  | `/orders/:id/assign`        | Assign or unassign (`courierId`: string or `null`)                        |
| GET    | `/day-view?date=YYYY-MM-DD` | Day view: slots, couriers with loadBySlot, unassigned orders              |

Validation: `scheduledHour` ∈ [10, 17], `workUnits` > 0, `courierId` must exist or be null.
