# Salmon Restaurant — Frontend UI/UX Structure (Phase 5)

Angular 22, standalone components, Signals, lazy routes. SSR for public pages,
client-only for admin. This is the blueprint the frontend phases (10 public, 11 admin) build against.

---

## 1. Route map

**Public (SSR + prerender where static):**

| Path | Component | Notes |
|---|---|---|
| `/` | `HomeComponent` | hero, featured dishes, category preview, gallery strip, hours, map, CTA |
| `/menu` | `MenuComponent` | category filter, search, cards, pagination, 4 states |
| `/menu/:slug` | `MenuItemDetailComponent` | full dish, images, allergens, ingredients, portion |
| `/gallery` | `GalleryComponent` | category filter, responsive grid, lightbox |
| `/about` | `AboutComponent` | history, concept, values, team — all from SiteSetting |
| `/contact` | `ContactComponent` | contact info, hours, map, socials, form |
| `**` | `NotFoundComponent` | 404 |

**Admin (lazy chunk, client-only, guarded):**

| Path | Component | Guard |
|---|---|---|
| `/admin/login` | `AdminLoginComponent` | `guestGuard` (redirect if already in) |
| `/admin` | `AdminLayoutComponent` | `authGuard` | 
| `/admin/dashboard` | `DashboardComponent` | authGuard |
| `/admin/menu/categories` | `MenuCategoriesComponent` | authGuard + `roleGuard(MENU_MANAGER)` |
| `/admin/menu/items` · `/new` · `/:id/edit` | `MenuItemsComponent` / `MenuItemFormComponent` | menu role |
| `/admin/menu/allergens` · `/menu/ingredients` | list/form | menu role |
| `/admin/gallery/categories` · `/gallery/images` | list/form | `roleGuard(CONTENT_MANAGER)` |
| `/admin/site-settings` | `SiteSettingsComponent` | content role |
| `/admin/messages` | `MessagesComponent` | content role |
| `/admin/users` · `/admin/audit-logs` | `UsersComponent` / `AuditLogsComponent` | `roleGuard(SUPER_ADMIN)` |
| `/admin/account` | `AccountComponent` | authGuard (password + sessions) |

**Lazy loading:** every route uses `loadComponent` (or `loadChildren` for admin). The whole
`/admin` tree is one lazy bundle, kept out of the public/SSR path entirely.

---

## 2. Folder structure (`frontend/src/app`)

```
app/
├─ core/
│  ├─ services/      auth, api (typed HTTP), seo/meta, notification, locale
│  ├─ guards/        authGuard, roleGuard, guestGuard
│  ├─ interceptors/  withCredentials, csrf, httpError, loading
│  └─ config/        API base URL, app tokens
├─ shared/
│  ├─ components/    (see §3)
│  ├─ directives/    lazyImage, clickOutside
│  └─ pipes/         localize (picks ka/en/ru), price, portion
├─ layout/
│  ├─ public/        header, nav (desktop + mobile drawer), footer
│  └─ admin/         admin-shell (sidebar + topbar)
├─ features/
│  ├─ home/ menu/ menu-item/ gallery/ about/ contact/ not-found/
│  └─ admin/         dashboard, menu, gallery, site-settings, messages, users, audit, account
├─ i18n/             locale setup + translation loader
├─ models/           LocalizedText, MenuItem, GalleryImage, ... (mirror the API contract)
└─ styles/           tokens, mixins, global (SCSS)
```

---

## 3. Reusable components (`shared/`)

**Public/shared:** `DishCard`, `GalleryThumb`, `CategoryFilterBar`, `SearchField` (debounced),
`Paginator`, `ResponsiveImage` (Cloudinary `srcset` + native lazy-load + blur placeholder),
`LoadingSkeleton` (card / list / detail variants), `EmptyState`, `ErrorState` (with retry),
`Modal`/`Dialog` (accessible, focus-trapped), `Lightbox`, `Toast`, `ConfirmDialog`,
`OrnamentDivider` (SVG/CSS gold motif), `Breadcrumbs`, `LanguageSwitcher`.

**Admin:** `AdminSidebar`, `AdminTopbar`, `DataTable` (sortable + paginated),
`LocalizedTextInput` (ka/en/ru tabs; ka required), `ImageUploader` (drag-drop, preview, progress),
`ReorderList` (drag-drop → `sortOrder`), `StatusBadge`, `FormField` wrappers, `ConfirmDelete`.

Rule from the brief: no giant components. Pages compose small pieces; data lives in feature
services (Signals), not in components.

---

## 4. Per-view states

Every data view renders one of four states: **loading** (skeleton) · **loaded** ·
**empty** (friendly message + action) · **error** (message + retry). Forms add
**idle / submitting / success / error**. Missing images fall back to a branded placeholder.
Offline / API down → cached content where possible + a clear banner.

---

## 5. Design tokens (SCSS variables)

From the brief's brand direction. Exact hex values are **placeholders** until the logo/brand
sheet arrives — refined then.

```
Colors (semantic)
  --color-primary      deep navy / sea blue     (headers, primary text on light)
  --color-primary-700  darker blue              (hovers, footer)
  --color-accent       gold                      (lines, small highlights, CTA border)
  --color-sand         sandy beige               (section backgrounds)
  --color-cream        light cream               (page background)
  --color-surface      white                     (cards)
  --color-text         near-black on cream
  --color-muted        muted grey-blue
  status: success / warning / danger (admin)

Typography
  --font-heading   elegant serif — MUST support Georgian (mkhedruli):
                   e.g. "Noto Serif Georgian" (or a BPG serif). ⚠ many Latin
                   serifs (Playfair, Cormorant) have NO Georgian glyphs.
  --font-body      readable sans with Georgian — e.g. "Noto Sans Georgian" / FiraGO.
  type scale: 12 / 14 / 16 (base) / 20 / 24 / 32 / 40 / 56
  fonts self-hosted, subsetted (latin + georgian), `font-display: swap`, key fonts preloaded.

Spacing   4 / 8 / 12 / 16 / 24 / 32 / 48 / 64
Radius    subtle (2–6px) — classic, not rounded-modern
Shadow    soft, minimal
Ornaments thin gold rules, classic frames, subtle wave dividers — lightweight SVG/CSS,
          never blocking readability or weighing the page down.
```

---

## 6. Responsive (mobile-first)

| Token | Min width | Target |
|---|---|---|
| xs | 0 | small phones |
| sm | 480px | large phones |
| md | 768px | tablets |
| lg | 1024px | laptops |
| xl | 1440px | large monitors |

Fluid container with max-width; menu/gallery grids: 1 col (xs) → 2 (sm) → 3 (md) → 4 (lg+).
No horizontal scroll, no text overlap, images always fluid. Desktop nav collapses to an
accessible mobile drawer below `md`.

---

## 7. Accessibility (WCAG 2.2 AA target)

Semantic landmarks (`header/nav/main/footer`), skip-to-content link, visible focus states,
focus moved to `<h1>`/main on route change (works with SSR), focus-trapped accessible modal &
mobile drawer, real `<label>`s, `alt` pulled from image data, AA contrast, full keyboard nav.

---

## 8. SEO / meta (SSR)

A `SeoService` sets per-route `title`, `meta description`, Open Graph, canonical, and JSON-LD
(`Restaurant` + `LocalBusiness`, using the real Batumi address / hours / phone from SiteSetting).
Because public pages are server-rendered, all of this is in the initial HTML for crawlers and
social scrapers. `sitemap.xml` + `robots.txt` generated at build. `hreflang` added when EN/RU launch.

---

## 9. i18n

Georgian at launch; architecture ready for EN/RU. A `localize` pipe/service reads the
`{ ka, en, ru }` JSON from the API by active locale (fallback → `ka`). Static UI strings live in
translation files. Locale in the URL later (`/en/...`) so each language is separately indexable.
```
