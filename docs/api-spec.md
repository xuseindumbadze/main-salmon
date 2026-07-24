# Salmon Restaurant — API Contract (Phase 4)

REST API for the NestJS backend. This is the design/reference the later phases
(auth, CRUD, image upload, integration) implement against. No code yet.

---

## 1. Conventions

**Base path:** `/api/v1` — public routes under `/api/v1/...`, admin routes under `/api/v1/admin/...`.

**Versioning:** URL-based (`/v1`). Breaking changes → `/v2`.

**Content types:** `application/json` for all bodies except image upload (`multipart/form-data`).

**IDs:** `cuid` strings.

**Auth model (admin):** server-side **session** in a `HttpOnly` + `Secure` + `SameSite=Lax` cookie.
No token in JS. Every **state-changing** admin request (`POST/PATCH/PUT/DELETE`) must also send a
**CSRF token** via the `X-CSRF-Token` header (double-submit cookie pattern). Fetch it from
`GET /api/v1/admin/csrf-token`.

**Localization:** all localized fields are returned as the **full JSON object**
`{ "ka": "...", "en": "...", "ru": "..." }`. The frontend/SSR picks the active locale (fallback → `ka`).
No per-language endpoints; this keeps caching simple and admin editing complete.

---

## 2. Response & error format

**Single resource** → the object directly:
```json
{ "id": "clx...", "slug": "salmon-tartare", "price": "28.00", "name": { "ka": "..." } }
```

**Collections** → `data` + `meta`:
```json
{
  "data": [ { "id": "clx..." } ],
  "meta": { "page": 1, "pageSize": 20, "total": 57, "totalPages": 3 }
}
```

**Errors** (uniform, via a Nest exception filter — never leaks stack traces in production):
```json
{
  "statusCode": 400,
  "error": "Bad Request",
  "message": "validation failed",
  "details": [ { "field": "name.ka", "message": "required" } ],
  "path": "/api/v1/admin/menu/items",
  "timestamp": "2026-07-23T10:00:00.000Z"
}
```

**Status codes:** `200` ok · `201` created · `204` no content · `400` validation · `401` not authenticated ·
`403` wrong role · `404` not found · `409` conflict (unique/slug) · `429` rate limited · `500` server error.

---

## 3. Pagination, filtering, sorting

- Pagination: `?page=1&pageSize=20` (default `20`, max `100`). Responses include `meta`.
- Sorting: `?sort=sortOrder&order=asc` (allowlisted sort fields per resource).
- Menu item filters (public): `?categorySlug=&search=&popular=true&featured=true`.
- Menu item filters (admin): `?categoryId=&search=&available=&includeDeleted=false`.
- `search` is debounced on the frontend and matched server-side against the `ka`
  (and later `en`/`ru`) keys of `name`/`shortDescription`.

---

## 4. Rate limiting (`@nestjs/throttler`)

- Global default: e.g. 100 req / 15 min / IP.
- `POST /api/v1/contact`: strict (e.g. 5 / hour / IP) + honeypot field + optional CAPTCHA.
- `POST /api/v1/admin/auth/login`: strict (e.g. 5 / 15 min / IP) **and** per-account
  `failedLoginAttempts` + `lockedUntil` lockout.

---

## 5. RBAC matrix

At launch only `SUPER_ADMIN` is seeded; the others are wired but unused until needed.

| Module            | SUPER_ADMIN | MENU_MANAGER | CONTENT_MANAGER |
|-------------------|:-----------:|:------------:|:---------------:|
| Auth / own account| ✓           | ✓            | ✓               |
| Menu (cat/items/images/allergens/ingredients) | ✓ | ✓ | — |
| Gallery           | ✓           | —            | ✓               |
| Site settings     | ✓           | —            | ✓               |
| Contact messages  | ✓           | —            | ✓               |
| Admin users & roles | ✓         | —            | —               |
| Audit logs        | ✓           | —            | —               |
| Hard delete       | ✓           | —            | —               |

---

## 6. Public endpoints (no auth)

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/health` | Liveness/readiness check |
| GET | `/api/v1/menu/categories` | Visible categories, ordered |
| GET | `/api/v1/menu/items` | Available items; filters + pagination |
| GET | `/api/v1/menu/items/:slug` | Item detail (available only) |
| GET | `/api/v1/gallery/categories` | Visible gallery categories |
| GET | `/api/v1/gallery/images` | Visible images; `?categorySlug=` + pagination |
| GET | `/api/v1/site-settings` | Bundle of public setting blocks (for SSR hydration) |
| GET | `/api/v1/site-settings/:key` | One public setting block |
| POST | `/api/v1/contact` | Submit a contact message |

Public `site-settings` keys are an allowlist (e.g. `home.hero`, `about.content`,
`contact.info`, `opening.hours`, `social.links`, `footer`, `seo.*`). Non-public keys are never exposed here.

---

## 7. Admin — authentication & account

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/admin/csrf-token` | Returns a CSRF token (also set as a readable cookie) |
| POST | `/api/v1/admin/auth/login` | email + password → sets session cookie |
| POST | `/api/v1/admin/auth/logout` | Revoke current session |
| GET | `/api/v1/admin/auth/me` | Current admin + role + permissions |
| POST | `/api/v1/admin/auth/change-password` | Change own password (Argon2id) |
| GET | `/api/v1/admin/auth/sessions` | List own active sessions (device/IP/last used) |
| DELETE | `/api/v1/admin/auth/sessions/:id` | Revoke a specific session |
| DELETE | `/api/v1/admin/auth/sessions` | Revoke all other sessions |

---

## 8. Admin — menu

**Categories**

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/admin/menu/categories` | List (incl. hidden; `?includeDeleted=`) |
| POST | `/api/v1/admin/menu/categories` | Create |
| GET | `/api/v1/admin/menu/categories/:id` | Detail |
| PATCH | `/api/v1/admin/menu/categories/:id` | Update (name, description, isVisible) |
| DELETE | `/api/v1/admin/menu/categories/:id` | Soft delete (dishes keep their data, link cleared) |
| POST | `/api/v1/admin/menu/categories/:id/restore` | Restore |
| PATCH | `/api/v1/admin/menu/categories/reorder` | Bulk `sortOrder` |

**Items**

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/admin/menu/items` | List; filters + pagination + `?includeDeleted=` |
| POST | `/api/v1/admin/menu/items` | Create |
| GET | `/api/v1/admin/menu/items/:id` | Detail (with images, allergens, ingredients) |
| PATCH | `/api/v1/admin/menu/items/:id` | Update (price, flags, category, availability…) |
| DELETE | `/api/v1/admin/menu/items/:id` | Soft delete |
| POST | `/api/v1/admin/menu/items/:id/restore` | Restore |
| PATCH | `/api/v1/admin/menu/items/reorder` | Bulk `sortOrder` |

**Item images**

| Method | Path | Description |
|---|---|---|
| POST | `/api/v1/admin/menu/items/:id/images` | Upload (multipart; validated → Cloudinary) |
| PATCH | `/api/v1/admin/menu/images/:imageId` | Update `alt`, `sortOrder` |
| POST | `/api/v1/admin/menu/images/:imageId/primary` | Set as the single primary (transaction) |
| DELETE | `/api/v1/admin/menu/images/:imageId` | Delete (Cloudinary + DB) |
| PATCH | `/api/v1/admin/menu/items/:id/images/reorder` | Bulk `sortOrder` |

**Allergens** — `GET/POST /api/v1/admin/allergens`, `GET/PATCH/DELETE /api/v1/admin/allergens/:id` (unique `code`).

**Ingredients** — `GET/POST /api/v1/admin/ingredients`, `GET/PATCH/DELETE /api/v1/admin/ingredients/:id` (unique `slug`).

---

## 9. Admin — gallery

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/admin/gallery/categories` | List (incl. hidden) |
| POST | `/api/v1/admin/gallery/categories` | Create |
| PATCH | `/api/v1/admin/gallery/categories/:id` | Update |
| DELETE | `/api/v1/admin/gallery/categories/:id` | Soft delete |
| POST | `/api/v1/admin/gallery/categories/:id/restore` | Restore |
| PATCH | `/api/v1/admin/gallery/categories/reorder` | Bulk `sortOrder` |
| GET | `/api/v1/admin/gallery/images` | List; `?categoryId=` + pagination |
| POST | `/api/v1/admin/gallery/images` | Upload (multipart; `categoryId`, `title`, `alt`) |
| PATCH | `/api/v1/admin/gallery/images/:id` | Update `title`, `alt`, `isVisible`, `sortOrder` |
| DELETE | `/api/v1/admin/gallery/images/:id` | Delete (Cloudinary + DB) |
| POST | `/api/v1/admin/gallery/images/:id/restore` | Restore |
| PATCH | `/api/v1/admin/gallery/images/reorder` | Bulk `sortOrder` |

---

## 10. Admin — site settings

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/admin/site-settings` | All setting blocks |
| GET | `/api/v1/admin/site-settings/:key` | One block |
| PUT | `/api/v1/admin/site-settings/:key` | Upsert the block's `value` (localized JSON) |

---

## 11. Admin — contact messages

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/admin/contact-messages` | List; `?status=` + pagination |
| GET | `/api/v1/admin/contact-messages/:id` | Detail |
| PATCH | `/api/v1/admin/contact-messages/:id` | Update `status` (NEW/SEEN/PROCESSED/ARCHIVED/SPAM) |
| DELETE | `/api/v1/admin/contact-messages/:id` | Soft delete |
| POST | `/api/v1/admin/contact-messages/:id/restore` | Restore |

---

## 12. Admin — users, roles, audit (SUPER_ADMIN)

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/admin/users` | List admins |
| POST | `/api/v1/admin/users` | Create admin (assign role) |
| GET | `/api/v1/admin/users/:id` | Detail |
| PATCH | `/api/v1/admin/users/:id` | Update (role, isActive, name) |
| DELETE | `/api/v1/admin/users/:id` | Deactivate/remove |
| GET | `/api/v1/admin/roles` | List roles |
| GET | `/api/v1/admin/audit-logs` | List; `?action=&entityType=&adminUserId=&from=&to=` + pagination |

---

## 13. Example payloads

**POST `/api/v1/contact`** (request):
```json
{
  "name": "Ana",
  "email": "ana@example.com",
  "phone": null,
  "message": "Table for 4 on Friday?",
  "consent": true,
  "company": ""    // honeypot — must be empty
}
```
→ `201` `{ "id": "clx...", "status": "NEW" }` (bots/rate-limit → `429`; missing email&phone → `400`).

**POST `/api/v1/admin/auth/login`** (request):
```json
{ "email": "admin@salmon.ge", "password": "••••••••" }
```
→ `200` `{ "id": "clx...", "name": "Admin", "role": "SUPER_ADMIN" }` + session cookie.
Too many attempts → `429`; locked account → `403`.

**POST `/api/v1/admin/menu/items`** (request):
```json
{
  "slug": "salmon-tartare",
  "name": { "ka": "სალმონის ტარტარი" },
  "shortDescription": { "ka": "..." },
  "fullDescription": { "ka": "..." },
  "price": "28.00",
  "portionValue": "180",
  "portionUnit": "GRAM",
  "categoryId": "clx...",
  "isAvailable": true,
  "isFeatured": true,
  "allergenIds": ["clx..."],
  "ingredientIds": ["clx...", "clx..."]
}
```
→ `201` created item. Duplicate active `slug` → `409`.

**GET `/api/v1/admin/menu/items?categoryId=clx...&page=1&pageSize=20`** (response):
```json
{
  "data": [
    {
      "id": "clx...",
      "slug": "salmon-tartare",
      "name": { "ka": "სალმონის ტარტარი" },
      "price": "28.00",
      "isAvailable": true,
      "isFeatured": true,
      "primaryImage": { "url": "https://res.cloudinary.com/...", "alt": { "ka": "..." } }
    }
  ],
  "meta": { "page": 1, "pageSize": 20, "total": 42, "totalPages": 3 }
}
```

---

## 14. Notes for later phases

- Image upload endpoints validate MIME **and** magic bytes + size before touching Cloudinary.
- Every mutating admin action writes an `AuditLog` row (no secrets in `metadata`).
- Reservation module is **not** in v1; it would slot in as `/api/v1/reservations` + an admin group later,
  with no change to existing endpoints.
