# Salmon — პროექტის სრული გეგმა

ზღვის პროდუქტების რესტორანი, ბათუმი. Full-stack production საიტი ადმინისტრატორის პანელით.
დოკუმენტი აერთიანებს ყველა შეთანხმებულ გადაწყვეტილებას (ფაზები 1–5) და დარჩენილ სამუშაოს (ფაზები 6–16).

---

## 1. რას ვაშენებთ

Multi-page საიტი, სამი მკაფიოდ გამიჯნული ფენით: **Angular frontend · NestJS backend · PostgreSQL**.

**საჯარო გვერდები:** მთავარი · მენიუ · კერძის დეტალური გვერდი · გალერეა · ჩვენ შესახებ · კონტაქტი · 404
**დაცული:** ადმინის ავტორიზაცია + პანელი (მენიუ, კატეგორიები, გალერეა, საიტის ტექსტები, შეტყობინებები, ანგარიში)

მთელი კონტენტი დინამიურია — ბაზიდან იკითხება და ადმინის პანელიდან იმართება. კოდში hardcoded ტექსტი, ფასი ან ფოტო არ რჩება.

**რეალური მონაცემები (Google Business):** აეროპორტის გზატკეცილი 98, ბათუმი 6000 · +995 575 77 77 25 · 4.8 (216 შეფასება) · დარბაზი / წაღება / მიტანა · იხსნება 09:30.
დასაზუსტებელი: სრული კვირის საათები, ელფოსტა, სოციალური ბმულები, რეალური მენიუ და ფასები, ფოტოები, ლოგო.

**V1-ში არ შედის:** რეზერვაცია, ონლაინ გადახდა, მიტანის სისტემა. არქიტექტურა ისეა, რომ რეზერვაციის მოდული მოგვიანებით დაემატება არსებულის გადაწერის გარეშე.

---

## 2. ტექნოლოგიური სტეკი და დასაბუთება

| ფენა | არჩევანი | რატომ |
|---|---|---|
| Frontend | **Angular 22** (standalone, Signals, SSR) | მიმდინარე stable; შენი ძირითადი სტეკი |
| ენა | TypeScript + SCSS | type-safety, ბრიფის მოთხოვნა |
| State | Signals + services | ამ მასშტაბზე NgRx overkill; RxJS რჩება HTTP-სთვის |
| Backend | **NestJS** | Angular-ის იდენტური არქიტექტურა (modules, DI, guards); სტრუქტურას თავად ახვევს, რაც მარტო მუშაობისას კრიტიკულია. Express უფრო მოქნილია, მაგრამ ყველაფერი ხელით იწყობა |
| ORM | **Prisma 7** | სრული type-safety, სუფთა migrations, საუკეთესო DX. TypeORM decorator-ებით უფრო "Angular-ულია", მაგრამ migration-ებზე სუსტი |
| ბაზა | PostgreSQL | ბრიფის მოთხოვნა; relations და constraints |
| ფოტოები | **Cloudinary** | ავტომატური WebP/AVIF, thumbnail, CDN, უფასო tier საკმარისი |
| Auth | **Server-side sessions** + HttpOnly cookie + CSRF | 1–2 ადმინი; მარტივი revocation, "აქტიური სესიები", refresh-rotation-ის სირთულის გარეშე |
| პაროლი | Argon2id | bcrypt-ზე ძლიერი |
| Hosting | Render + Neon + Cloudinary | ერთი dashboard, GitHub auto-deploy, უფასო HTTPS |

**Prisma 7-ის სპეციფიკა:** generator არის `prisma-client` (არა deprecated `prisma-client-js`), სავალდებულო `output` path-ით; `DATABASE_URL` გადადის `prisma.config.ts`-ში; PostgreSQL-ს სჭირდება `@prisma/adapter-pg` driver adapter.

**Angular 22-ის მოთხოვნა:** Node.js 22.22+ ან 24.13+ და TypeScript 5.9+. dev-გარემო, CI და hosting ერთსა და იმავე Node ვერსიაზე უნდა იყოს.

---

## 3. მონაცემთა ბაზის მოდელი

**Entity-ები:** `Role` · `AdminUser` · `Session` · `MenuCategory` · `MenuItem` · `MenuItemImage` · `Allergen` · `Ingredient` · `GalleryCategory` · `GalleryImage` · `SiteSetting` · `ContactMessage` · `AuditLog`

**პრინციპები:**
- **i18n JSON-ით** — ყველა ტექსტური ველი `{ ka, en, ru }`. გაშვებაზე მხოლოდ `ka` ივსება; ენის დამატება სქემას არ ცვლის.
- **Soft delete** — კრიტიკული ჩანაწერები `deletedAt`-ით; შემთხვევითი წაშლა აღდგენადია.
- **კატეგორიის უსაფრთხო წაშლა** — `onDelete: SetNull`, კერძები არ იშლება.
- **ფასი** — `Decimal(10,2)`, არა Float.
- **პორცია** — სტრუქტურირებული `portionValue` + `portionUnit` enum, რომ ერთეული თითო ენაზე სწორად ითარგმნოს.
- **სტაბილური key-ები** — `Allergen.code`, `Ingredient.slug` დუბლიკატების საწინააღმდეგოდ.
- **Audit** — `actorEmail` snapshot; `metadata`-ში არასდროს პაროლის hash, token ან cookie.

**Raw SQL migration-ში** (Prisma DSL ვერ გამოხატავს):
- partial unique index slug-ებზე მხოლოდ აქტიურ row-ებზე → წაშლილი slug ხელახლა გამოიყენება
- partial unique index `("menuItemId") WHERE "isPrimary" = true` → თითო კერძს ერთი მთავარი ფოტო
- CHECK constraint → `ContactMessage`-ს მინიმუმ email ან phone

---

## 4. API კონტრაქტი

Base: `/api/v1` (public) და `/api/v1/admin` (დაცული). ვერსირება URL-ით.

- **პასუხი:** ერთი რესურსი → ობიექტი; სია → `{ data, meta }` pagination-ით. შეცდომა → ერთი სტანდარტული ფორმატი, production-ში stack trace-ის გარეშე.
- **Pagination:** `?page&pageSize` (max 100); sorting allowlist-ით; menu-ზე `categorySlug/search/popular/featured`.
- **Localization:** endpoint-ები აბრუნებენ სრულ `{ ka, en, ru }` ობიექტს; locale-ს frontend ირჩევს.
- **Rate limiting:** გლობალური + მკაცრი `POST /contact` (honeypot-ით) და `POST /admin/auth/login` (+ account lockout).
- **Soft delete:** `DELETE` = soft, `POST .../restore` = აღდგენა, hard delete მხოლოდ Super Admin-ს.
- **Reorder:** ცალკე `PATCH .../reorder` drag-and-drop-ისთვის.

სრული endpoint-ების ცხრილი და მაგალითები — `api-spec.md`.

---

## 5. Frontend სტრუქტურა

```
app/
├─ core/        services (auth, api, seo, notification) · guards · interceptors (csrf, error, credentials)
├─ shared/      DishCard, ResponsiveImage, Paginator, LoadingSkeleton, EmptyState, ErrorState,
│               Modal, Lightbox, Toast, OrnamentDivider, LocalizedTextInput, ImageUploader, DataTable
├─ layout/      public header/nav/footer · admin shell
├─ features/    home · menu · menu-item · gallery · about · contact · not-found · admin/*
├─ i18n/ models/ styles/
```

- ყველა route lazy (`loadComponent`); მთელი `/admin` ერთი ცალკე bundle-ია და SSR-ში არ ხვდება.
- **ოთხი state ყველგან:** loading (skeleton) / loaded / empty / error (retry). ფორმებზე idle/submitting/success/error.
- **ლოგიკა service-ებშია** (Signals), არა კომპონენტებში — დიდი კომპონენტების თავიდან ასაცილებლად.

**დიზაინის ტოკენები:** ღრმა ლურჯი (`#0a1f33`), ოქრო (`#c9a227`), ქვიშისფერი (`#e8ddc8`), კრემი (`#faf6ee`), თეთრი. სათაურები — serif, ტექსტი — sans.
**⚠ ფონტები:** სათაურის serif **აუცილებლად ქართულის მხარდაჭერით** — Playfair/Cormorant-ს ქართული glyph-ები არ აქვს. ვიყენებთ Noto Serif Georgian + Noto Sans Georgian, self-hosted და subset-ული.
**ორნამენტები:** თხელი ოქროსფერი ხაზი, კლასიკური ჩარჩო, ძალიან დახვეწილი ტალღის მოტივი სექციების გამყოფად — მსუბუქი SVG/CSS, კითხვადობის ხელშეშლის გარეშე.

**Responsive:** mobile-first, breakpoints 0 / 480 / 768 / 1024 / 1440. Grid 1→2→3→4 სვეტი. ჰორიზონტალური scroll არსად.

---

## 6. უსაფრთხოების გეგმა

არჩეული მიდგომა: **session + HttpOnly/Secure/SameSite cookie + CSRF token**.

| ფენა | ღონისძიება |
|---|---|
| პაროლი | Argon2id · login attempt limiting · account lockout · ბოლო login-ის ლოგი |
| სესია | HttpOnly + Secure + SameSite · revocation · cleanup job expired/revoked სესიებზე |
| ტრანსპორტი | HTTPS ყველგან · Helmet · Content Security Policy |
| API | მკაცრი CORS · rate limiting · role-based guard ყველა admin endpoint-ზე |
| ინფუთი | DTO + class-validator · sanitization · Prisma parameterized queries (SQL injection) · Angular sanitization + CSP (XSS) |
| localized ველები | custom `@IsLocalizedText()` — `ka` სავალდებულო, `en`/`ru` optional, უცნობი language key იჭრება; global ValidationPipe `whitelist + forbidNonWhitelisted` |
| ფაილები | MIME **და** magic-bytes შემოწმება · ზომის ლიმიტი · მხოლოდ დაშვებული image ტიპები |
| ოპერაციული | audit log · უსაფრთხო error handling · secrets მხოლოდ env-ში + `.env.example` · `npm audit` · DB backup |

**პრინციპი:** frontend route guard მხოლოდ UX-ია. ყველა რეალური შემოწმება backend-ზეა და API არასდროს ენდობა frontend-ის მონაცემებს.

**RBAC:** გაშვებაზე ერთი `SUPER_ADMIN` seed-დება; `MENU_MANAGER` და `CONTENT_MANAGER` უკვე გაწერილია და ჩართვა refactor-ს არ საჭიროებს.

---

## 7. ფოტოების მართვა

Cloudinary. DB-ში ინახება `publicId` + URL + metadata (alt, title, order, category, visibility).

- URL-პარამეტრებით: WebP/AVIF, `q_auto`, responsive `srcset`, thumbnail
- lazy loading + blur placeholder + ზომის ლიმიტი
- **წაშლის თანმიმდევრობა:** ჯერ Cloudinary delete → შემდეგ DB delete; წარუმატებლობაზე retry queue (`PendingImageDeletion` ცხრილი)
- პერიოდული **orphan cleanup** job — ფაილი DB-ჩანაწერის გარეშე და პირიქით
- Angular-ის `assets/` ფოლდერში ადმინის ფოტოები არასდროს არ იმართება

---

## 8. SEO

**Angular SSR საჯარო გვერდებზე** — SPA-ს crawler-ები და სოც-ქსელის scraper-ები ხშირად ცარიელ HTML-ს იღებენ, ამიტომ:

- `@angular/ssr`; სტატიკური გვერდები prerender, დინამიური (menu, item detail) SSR
- **admin-ს SSR არ სჭირდება** — auth-ის მიღმაა, SEO-ღირებულება ნული
- თითო გვერდზე უნიკალური title · meta description · Open Graph · canonical
- JSON-LD: **Restaurant + LocalBusiness** რეალური ბათუმის მისამართით, საათებით, ტელეფონით
- sitemap.xml + robots.txt build-ზე; semantic HTML; alt ტექსტები ბაზიდან
- EN/RU-ს დამატებისას `hreflang` და locale URL-ში (`/en/...`)

---

## 9. Performance

lazy routes · code splitting · optimized production build · Cloudinary image optimization · font subsetting + preload · caching · API pagination · DB indexes · debounced search · loading skeletons · Core Web Vitals და Lighthouse შემოწმება · ზედმეტი ბიბლიოთეკების თავიდან აცილება.

---

## 10. Accessibility (WCAG 2.2 AA)

semantic landmarks · skip-to-content · focus states და focus route-ცვლილებაზე · focus-trapped modal და mobile drawer · რეალური `<label>`-ები · AA კონტრასტი · სრული keyboard navigation · alt ტექსტები · screen reader თავსებადობა.

---

## 11. i18n

ქართული გაშვებაზე; არქიტექტურა EN/RU-სთვის მზადაა.
დინამიური კონტენტი — `{ ka, en, ru }` JSON ბაზაში, `localize` pipe აქტიური locale-ით (fallback → `ka`).
სტატიკური UI ტექსტები — translation ფაილებში. მოგვიანებით locale URL-ში, რომ თითო ენა ცალკე ინდექსირდეს.

---

## 12. ტესტირება

**Frontend:** unit · component · form validation · service · route guard
**Backend:** unit · API integration · authentication · authorization · validation · file upload · rate limit
**E2E:** მენიუს ნახვა · კატეგორიით ფილტრი · ადმინის login · კერძის დამატება/რედაქტირება · ფოტოს ატვირთვა · კონტაქტ ფორმის გაგზავნა

**ცალკე ყურადღება:** soft-delete Prisma extension-ს ბრმად არ ვენდობით — ცალკე იტესტება ჩვეულებრივი queries, relation queries, restore და hard delete.

---

## 13. Deployment

**რეკომენდაცია:** Render (frontend SSR + backend, ორი service) + Neon PostgreSQL + Cloudinary.

| კომპონენტი | ვარიანტი | ხარჯი |
|---|---|---|
| Backend | Render Starter (always-on) | ~$7/თვე |
| Frontend SSR | Render service | ~$7/თვე |
| Frontend (ალტ.) | prerender-static → Cloudflare Pages | $0 |
| ბაზა | Neon free tier | $0 (Launch ~$15 თუ scale-to-zero-ს cold start გვიშლის) |
| ფოტოები | Cloudinary free | $0 |

**ჯამი:** ~$14–30/თვე კომფორტული always-on ვარიანტისთვის, ან ~$7/თვე მინიმალისტურით.
Railway ალტერნატივაა (usage-based, min $5). **Supabase-ს არ ვირჩევთ** — უფასო პროექტები 7 დღიანი უმოქმედობის შემდეგ ჩერდება, რაც ცოცხალი რესტორნის საიტისთვის გამოუსადეგარია.

**Domain:** უკვე გაქვს (.ge / .com). DNS Cloudflare-ზე → host-ის custom domain → HTTPS ავტომატურად.
**Env vars:** მხოლოდ host-ის dashboard-ში; repo-ში მხოლოდ `.env.example`.
**Migrations:** `prisma migrate deploy` release ეტაპზე.
**Backup:** Neon PITR + დამატებით scheduled `pg_dump`.
**Deploy:** GitHub `main`-ზე auto-deploy, ცალკე staging branch, health check-ები.

---

## 14. სამუშაოს რუკა

| # | ფაზა | სტატუსი |
|---|---|---|
| 1 | მოთხოვნების ანალიზი | ✅ დასრულებული |
| 2 | ტექნოლოგიები და არქიტექტურა | ✅ დასრულებული |
| 3 | მონაცემთა ბაზის მოდელი (`schema.prisma`) | ✅ დასრულებული |
| 4 | API endpoint-ების დაგეგმვა (`api-spec.md`) | ✅ დასრულებული |
| 5 | UI/UX სტრუქტურა (`ui-structure.md`) | ✅ დასრულებული |
| — | **ვიზუალური პროტოტიპი** (კლიენტთან საჩვენებელი) | ✅ დასრულებული |
| 6 | პროექტების scaffold (Angular + Nest + Prisma + Git) | ⏳ შემდეგი |
| 7 | Backend authentication (session, Argon2id, guards) | ⏳ |
| 8 | Backend CRUD (menu, gallery, settings, messages) | ⏳ |
| 9 | Image upload (Cloudinary, ვალიდაცია, cleanup) | ⏳ |
| 10 | Frontend საჯარო გვერდები (პროტოტიპიდან Angular-ში) | ⏳ |
| 11 | Admin dashboard | ⏳ |
| 12 | Frontend ↔ backend ინტეგრაცია | ⏳ |
| 13 | Security hardening | ⏳ |
| 14 | ტესტირება | ⏳ |
| 15 | Performance და SEO | ⏳ |
| 16 | Production deployment | ⏳ |

**შემოთავაზებული რიტმი:** 16 პატარა ფაზის ნაცვლად — 5 დიდი ბლოკი: (ა) scaffold + auth, (ბ) სრული backend CRUD + upload, (გ) სრული საჯარო frontend, (დ) სრული admin + ინტეგრაცია, (ე) hardening + ტესტები + deploy. თითო ბლოკი დასრულებული და გაშვებადია — უფრო სწრაფია, მაგრამ ისევ შემოწმებადი.

---

## 15. რა მჭირდება შენგან

1. სრული კვირის სამუშაო საათები
2. ელფოსტა და სოციალური ქსელების ბმულები
3. რეალური მენიუ: კერძები, კატეგორიები, აღწერები, ფასები, ალერგენები
4. ფოტოები — კერძები, ინტერიერი, ექსტერიერი
5. ლოგო (SVG სასურველია) და ბრენდის ზუსტი ფერები
6. ჩვენ შესახებ გვერდის ტექსტი — ისტორია, კონცეფცია, გუნდი
7. domain-ის საბოლოო არჩევანი (.ge თუ .com)

ამათ გარეშეც ვაგრძელებთ — placeholder-ებით — და ადმინის პანელიდან ჩასვამ.
