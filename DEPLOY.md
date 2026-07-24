# განთავსება (Deployment)

საიტის ცოცხალ მისამართზე გაშვება. სულ ~20 წუთი.

---

## 0. სანამ დაიწყებ

- GitHub ანგარიში
- Vercel ანგარიში (უფასო — GitHub-ით შედი)
- დომენი (`.ge` nic.ge-ზე ან `.com`)

ხარჯი: **Vercel $0 · Sanity $0 · მხოლოდ დომენის საფასური.**

---

## 1. კოდი GitHub-ზე

VS Code-ის ტერმინალში, პროექტის **ძირიდან** (`salmon`, არა `web`):

```bash
git init
git add .
git commit -m "Salmon website"
```

GitHub-ზე შექმენი ახალი **private** repository (სახელი: `salmon`), მერე:

```bash
git remote add origin https://github.com/<შენი-სახელი>/salmon.git
git branch -M main
git push -u origin main
```

`.gitignore` უკვე იცავს `node_modules`, `.next` და `.env.local`-ს — **საიდუმლოები არ აიტვირთება.**

---

## 2. Vercel

1. [vercel.com/new](https://vercel.com/new) → `Import Git Repository` → აირჩიე `salmon`
2. **⚠️ მნიშვნელოვანი:** `Root Directory` → დააჭირე `Edit` → აირჩიე **`web`**
   (პროექტი ქვე-ფოლდერშია; ამის გარეშე build ვერ იპოვის)
3. Framework: `Next.js` — თვითონ ამოიცნობს
4. `Environment Variables` — დაამატე:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `dncd9jy4` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2026-07-01` |
| `NEXT_PUBLIC_SITE_URL` | `https://salmon.ge` *(შენი საბოლოო დომენი)* |

5. `Deploy`

2–3 წუთში მიიღებ ბმულს: `salmon-xxx.vercel.app` — **ეს უკვე ცოცხალი საიტია.**

---

## 3. დომენის დაკავშირება

**Vercel-ში:** `Settings` → `Domains` → ჩაწერე `salmon.ge` → `Add`.
Vercel გაჩვენებს ჩანაწერებს, რომლებიც დომენის მართვის პანელში უნდა დაამატო:

| ტიპი | სახელი | მნიშვნელობა |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

*(ზუსტი მნიშვნელობები Vercel-ის ეკრანზე იქნება — გამოიყენე ისინი, არა ეს მაგალითი.)*

**Cloudflare-ს თუ იყენებ:** DNS ჩანაწერებში ღრუბლის ხატულა **ნაცრისფერი** უნდა იყოს
(DNS only), არა ნარინჯისფერი — თორემ Vercel-ის სერტიფიკატი ვერ გამოიცემა.

**HTTPS ავტომატურია.** DNS-ის გავრცელებას 10 წუთიდან რამდენიმე საათამდე სჭირდება.

დაკავშირების შემდეგ Vercel-ში განაახლე `NEXT_PUBLIC_SITE_URL` და გააკეთე `Redeploy`
(sitemap-სა და OG ბმულებს სწორი მისამართი სჭირდებათ).

---

## 4. Sanity — ცოცხალი დომენის დაშვება

ეს ნაბიჯი **აუცილებელია**, თორემ `/studio` ცოცხალ საიტზე არ იმუშავებს.

[sanity.io/manage](https://sanity.io/manage) → პროექტი `salmon` → `API` → `CORS origins` → `Add CORS origin`:

| Origin | Allow credentials |
|---|---|
| `https://salmon.ge` | ✅ კი |
| `https://www.salmon.ge` | ✅ კი |
| `https://salmon-xxx.vercel.app` | ✅ კი |

`http://localhost:3000` უკვე დაშვებულია.

---

## 5. საკონტაქტო ფორმის შენახვა (არასავალდებულო)

ტოკენის გარეშე ფორმა მუშაობს, მაგრამ შეტყობინება მხოლოდ ლოგში იწერება.
Studio-ში რომ ჩანდეს:

1. `sanity.io/manage` → `API` → `Tokens` → `Add API token`
2. სახელი: `website-contact-form`, უფლება: **Editor**
3. დააკოპირე (ერთხელ ჩანს!)
4. Vercel → `Settings` → `Environment Variables` → დაამატე `SANITY_API_WRITE_TOKEN`
5. `Redeploy`

⚠️ ეს **საიდუმლოა**. კოდში არ ჩასვა, არავის გაუზიარო, ჩატში არ ჩააკოპირო.

---

## 6. მფლობელისთვის წვდომა

`sanity.io/manage` → `Members` → `Invite member` → ელფოსტა → როლი **Editor**.

Editor-ს კონტენტის რედაქტირება შეუძლია; პროექტის წაშლა ან წვდომების მართვა — არა.

---

## შემდგომი განახლებები

```bash
git add .
git commit -m "რა შეიცვალა"
git push
```

Vercel ავტომატურად ხედავს და 2 წუთში აქვეყნებს.
რაღაც თუ გატყდა — Vercel-ის `Deployments` → წინა ვერსია → `Promote to Production`.
დაბრუნება წამებში ხდება.

---

## შემოწმების სია გაშვების შემდეგ

- [ ] ყველა გვერდი იხსნება
- [ ] `/studio` იხსნება და შესვლა შესაძლებელია
- [ ] ბმულის გაზიარებისას ლოგო ჩანს (WhatsApp / Facebook)
- [ ] ჩანართზე favicon ჩანს
- [ ] `salmon.ge/sitemap.xml` იხსნება
- [ ] ტელეფონზე გახსნა და ყველა გვერდის გადამოწმება
- [ ] საკონტაქტო ფორმის გატესტვა
- [ ] Google Search Console-ში დომენის დამატება და sitemap-ის გაგზავნა
