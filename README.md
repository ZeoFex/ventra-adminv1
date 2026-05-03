# VentraPOS Platform Admin

Internal **superadmin** dashboard for [VentraPOS](https://www.ventrapos.com). It consumes the VentraPOS HTTP API’s **`/api/platform/*`** routes (OpenAPI tag `platform`, secured with `X-Ventra-Platform-Key` per `api-1.json`).

## Stack

- **React 19**, **TypeScript**, **Vite 6**
- **React Router** 7, **TanStack Query** 5, **Zustand** (persisted session)
- **Express** dev/production server with an API **proxy** (keeps the platform key on the server)
- **Tailwind CSS** 4, **Motion**, **Recharts**, **Lucide**

## Prerequisites

- Node.js 20+ (recommended)
- A VentraPOS **platform API key** (`VENTRA_PLATFORM_API_KEYS` on the backend; sent as `X-Ventra-Platform-Key`)
- Superadmin credentials for **`POST /api/superadmin/auth/login`** if you use the in-app login flow (not tenant **`/api/auth/login`**)

## Configuration

Create a `.env` file in the project root (the server loads it via `dotenv`):

| Variable | Purpose |
|----------|---------|
| `VENTRA_API_URL` | Base URL for the VentraPOS API (default: `https://www.ventrapos.com`) |
| `VENTRA_PLATFORM_KEY` | Platform key injected by the proxy on `/api/platform/*` requests |

Example:

```bash
VENTRA_API_URL=https://www.ventrapos.com
VENTRA_PLATFORM_KEY=your-platform-key-here
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Run Express + Vite in middleware mode on port **3000** |
| `npm run build` | Build the SPA and bundle `server.ts` → `server.js` |
| `npm start` | Serve production build (run `build` first) |
| `npm run lint` | Typecheck with `tsc --noEmit` |

Open [http://localhost:3000](http://localhost:3000) after `npm run dev`.

## How it talks to the API

1. **Platform data**: Browser calls same-origin paths like `/api/platform/overview`. Express forwards them to `${VENTRA_API_URL}` with **`X-Ventra-Platform-Key`** set from `VENTRA_PLATFORM_KEY` (see `server.ts`).
2. **Superadmin login**: `POST /api/superadmin/auth/login` (and **`/api/superadmin/auth/logout`**, **`GET …/session`**) are proxied without the platform key; the app stores the returned JWT and sends **`Authorization: Bearer …`** on later requests (platform routes still rely on the server-injected platform key).

The OpenAPI reference in this repo is **`api-1.json`** (VentraPOS API v1). Track implementation work in **[`PLATFORM_API_TODO.md`](./PLATFORM_API_TODO.md)**.

## Implemented vs OpenAPI (`/api/platform/*`)

The spec defines **GET** list/read endpoints across the platform surface, plus **write** operations on businesses and users.

### Wired in the UI and client today

| OpenAPI path | Methods used in app |
|--------------|---------------------|
| `GET /api/platform/overview` | Dashboard (overview cards, plan breakdown, health, signals) |
| `GET /api/platform/stats` | Fetched on dashboard but **not yet rendered** in the UI |
| `GET /api/platform/businesses` | Business directory table |
| `GET /api/platform/businesses/{id}` | Merchant detail page |
| `GET /api/platform/billing/summary` | Directory summary strip |
| `GET /api/platform/audit-logs` | Audit logs table |
| `POST /api/superadmin/auth/login` | Login (OpenAPI `superadmin`; not `/api/auth/*`) |
| `POST /api/superadmin/auth/logout` | Logout (called from sidebar before clearing local session) |

### In the UI as placeholders (no platform API yet)

| Area | Notes |
|------|--------|
| `/billing` | Sidebar “Billing Exceptions” — static placeholder; API has **`GET /api/platform/billing/businesses`** |
| `/settings`, `/support` | Static placeholders |
| Merchant page sections | “Branches”, “Users & Permissions”, “Activity” marked **Coming soon** while **`GET /api/platform/branches`**, **`/api/platform/users`**, **`/roles`**, **`/permissions`**, **`/user-roles`**, etc. exist in the spec |

### Not yet integrated (spec-only for this dashboard)

These are **GET** in `api-1.json` but have no `platformService` methods or pages yet:

- `GET /api/platform/billing/businesses`
- `GET /api/platform/branches`
- `GET /api/platform/categories`, `customers`, `discounts`, `products`, `product-tags`, `product-variations`, `tags`
- `GET /api/platform/email-verifications`, `password-resets`, `pending-subscriptions`, `notifications`
- `GET /api/platform/expenses`, `reports`, `sales`, `sale-items`
- `GET /api/platform/permissions`, `roles`, `role-permissions`, `user-roles`, `users` (+ **`GET/PATCH/DELETE /api/platform/users/{id}`**, **`POST /api/platform/users`**)
- `GET /api/platform/referral-qualifications`

### Write operations not built in the UI

| Path | Methods in spec |
|------|-----------------|
| `/api/platform/businesses/{id}` | **PATCH** (e.g. edit profile / account flags — buttons are present but not wired) |
| `/api/platform/users` | **POST** |
| `/api/platform/users/{id}` | **PATCH**, **DELETE** |

### Product polish still open

- Directory **pagination** and **filters** are mostly cosmetic (fixed page “257”, etc.).
- **Search** on audit logs is not connected to query params or API.
- **Export** actions are buttons only (no download implementation).
- Align **TypeScript types** with real API payloads (currently partial / `any` in places).

## Repository layout (app code)

```
server.ts              # Express + Vite middleware; proxies /api/platform/* and /api/superadmin/auth/*
src/
  App.tsx              # Routes and shell layout
  main.tsx             # Query client + root
  services/api.ts      # Axios + platformService / authService
  store/useAuthStore.ts
  pages/               # Dashboard, Directory, Merchant, Audit logs, Login
  components/          # Sidebar, Header
  types.ts             # Shared UI types
api-1.json             # VentraPOS OpenAPI reference
```

## License / upstream

This project was bootstrapped from a template that included unrelated assets (for example AI Studio banner copy in an earlier README). The running app is VentraPOS-focused; remove or replace any unused template dependencies if you tighten the repo.
