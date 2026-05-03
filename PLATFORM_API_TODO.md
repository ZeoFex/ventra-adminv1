# Platform API implementation tracker

Check items off as you wire each **`/api/platform/*`** surface from [`api-1.json`](./api-1.json) into `platformService` / UI. Security is **`X-Ventra-Platform-Key`** (injected by `server.ts` on proxied requests).

**Legend:** `[ ]` not started · `[~]` partial (stub, wrong shape, or UI only) · `[x]` done

---

## Already integrated (baseline)

- [x] `GET /api/platform/overview` — Dashboard
- [~] `GET /api/platform/stats` — Fetched on dashboard, **not displayed**
- [x] `GET /api/platform/businesses` — Directory
- [x] `GET /api/platform/businesses/{id}` — Merchant detail
- [x] `GET /api/platform/billing/summary` — Directory summary cards
- [x] `GET /api/platform/audit-logs` — Audit logs page
- [x] `POST /api/superadmin/auth/login` — Login (OpenAPI `superadmin`; tenant `/api/auth/login` is not used)
- [x] `POST /api/superadmin/auth/logout` — Sidebar logout (best-effort before clearing local state)

---

## GET endpoints — not in client yet

- [ ] `GET /api/platform/billing/businesses` — use for **Billing exceptions** sidebar route (`/billing`)
- [ ] `GET /api/platform/branches` — merchant **Branches** panel (replace “Coming soon”)
- [ ] `GET /api/platform/categories`
- [ ] `GET /api/platform/customers`
- [ ] `GET /api/platform/discounts`
- [ ] `GET /api/platform/email-verifications`
- [ ] `GET /api/platform/expenses`
- [ ] `GET /api/platform/notifications`
- [ ] `GET /api/platform/password-resets`
- [ ] `GET /api/platform/pending-subscriptions`
- [ ] `GET /api/platform/permissions` — merchant **Users & permissions** area
- [ ] `GET /api/platform/product-tags`
- [ ] `GET /api/platform/product-variations`
- [ ] `GET /api/platform/products`
- [ ] `GET /api/platform/referral-qualifications`
- [ ] `GET /api/platform/reports`
- [ ] `GET /api/platform/role-permissions`
- [ ] `GET /api/platform/roles` — merchant **Users & permissions** area
- [ ] `GET /api/platform/sale-items`
- [ ] `GET /api/platform/sales`
- [ ] `GET /api/platform/tags`
- [ ] `GET /api/platform/user-roles` — merchant **Users & permissions** area
- [ ] `GET /api/platform/users` — merchant **Users** list / future platform-wide users screen
- [ ] `GET /api/platform/users/{id}` — user detail drawer or page

---

## Write endpoints — not wired

- [ ] `PATCH /api/platform/businesses/{id}` — **Edit profile** on merchant page (form + mutation + invalidation)
- [ ] `POST /api/platform/users` — create platform-scoped user (define UX: modal vs page)
- [ ] `PATCH /api/platform/users/{id}` — update user
- [ ] `DELETE /api/platform/users/{id}` — delete user (confirm dialog, guardrails)

---

## Cross-cutting / UX (not new paths, but required for “done”)

### Dashboard

- [ ] Surface **`/api/platform/stats`** in UI (charts, KPIs, or merge with overview)
- [ ] Wire **Export report** (define format + endpoint or client-side export from loaded data)
- [ ] **System signals**: “Investigate” / “Dismiss” / “View all” — navigation or actions

### Business directory (`/directory`)

- [ ] **Pagination** hooked to API query params (if supported by backend; align with response `total` / cursor)
- [ ] **Advanced filters** — map to query params when API documents them
- [ ] **Search** — same
- [ ] **Export** — CSV/JSON from current result set
- [ ] **Onboard business** — if out of scope for platform API, document; else link to flow

### Merchant detail (`/merchant/:id`)

- [ ] Replace **Coming soon**: branches (`GET /api/platform/branches` + filter by business if API supports)
- [ ] Replace **Coming soon**: users / roles / permissions (`users`, `roles`, `permissions`, `user-roles` + scoped queries if needed)
- [ ] **Activity & audit**: deep link to `/audit-logs` with `businessId` filter, or embedded timeline if API supports filter
- [ ] **Edit profile** → `PATCH /api/platform/businesses/{id}`

### Audit logs (`/audit-logs`)

- [ ] **Search** input → query params + refetch
- [ ] **Filter** UI → query params
- [ ] **Export logs**

### Billing route (`/billing`)

- [ ] Implement page using **`GET /api/platform/billing/businesses`** (table, filters, links to merchants)

### Settings / Support (`/settings`, `/support`)

- [ ] Define scope (purely static vs future `/api/platform/*`); update nav when known

### Engineering hygiene

- [ ] **`platformService`**: one method per path/method; shared types from OpenAPI or hand-written `types/platform.ts`
- [ ] **Error boundaries** + toast for 401/403/500 on platform calls
- [ ] **React Query**: `queryKey` conventions + `invalidateQueries` after mutations
- [ ] **Loading / empty states** for every new list view

---

## Quick counts

| Category | Approx. items |
|----------|----------------|
| GET paths left (spec-only) | 22 path patterns (+ `users/{id}`) |
| Write paths left | 4 operations (`PATCH` business, `POST` users, `PATCH`/`DELETE` user) |
| UX / polish rows above | ~20+ checkboxes |

Update this file as you ship; optional: reference PR numbers next to `[x]` items.
