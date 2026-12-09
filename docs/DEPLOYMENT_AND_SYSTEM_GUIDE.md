# Marudhar Tours India — Complete Architecture, Hosting & Deployment Guide

> **Live Website:** `https://marudhartoursindia.com` & `https://www.marudhartoursindia.com`  
> **Hosting Server:** EsteemHost cPanel (`122.165.226.124`, LiteSpeed + Node.js `20.20.2`)  
> **Repository:** `github.com/marudhartoursindia/-Treval_website` (Branch: `master`)

---

## 1. Poora System Aapas Mein Kaise Connect Hai? (Architecture Overview)

Yeh website ek **Next.js 16 Full-Stack Application** hai jo Vercel ke bina, poori tarah **EsteemHost cPanel** par run ho rahi hai, aur **GitHub**, **Google Sheets**, **Formspree**, **HioxIndia DNS**, aur **WordPress CMS** se judi hui hai.

```mermaid
flowchart LR
    Visitor["Visitor Browser (HTTPS)"] -->|"DNS: HioxIndia / OrderBox"| cPanel["EsteemHost cPanel (122.165.226.124)\nLiteSpeed Web Server + Let's Encrypt SSL"]
    cPanel -->|"lsnode / Passenger"| NodeServer["Node.js 20.20.2 Custom Server\n(server.js + .next build)"]
    
    NodeServer -->|"Tour, Destination, Blog, Settings"| GSheets["Google Sheets + Apps Script\n(google-sheet-db.js)"]
    NodeServer -->|"Fallback / Legacy CMS"| WP["Headless WordPress\n(cms.marudhartoursindia.com)"]
    NodeServer -->|"Local Disk Read/Write"| Disk["Server Disk\n(public/uploads/images & videos)"]
    NodeServer -->|"Media Backup & Fallback Read"| GH["GitHub Repo (-Treval_website)\nContents API + raw.githubusercontent"]
    
    Visitor -->|"Contact & Package Inquiry Forms"| Formspree["Formspree API"]
    Dev["Developer (VS Code / Git Push)"] -->|"Push to master"| GH
    GH -->|"GitHub Actions (Build .next + lftp FTP + tmp/restart.txt)"| cPanel
```

---

## 2. Hosting, DNS, SSL aur Server Kaise Kaam Karte Hain?

### A. Domain & DNS (`HioxIndia / OrderBox`)
Domain **`marudhartoursindia.com`** ke Nameservers (`hioxindia.*.orderbox-dns.com`) HioxIndia DNS panel par hain. Wahan se saare traffic ko alag-alag services par route kiya gaya hai:

| Record Type | Host | Destination / Value | Kaam (Purpose) |
|---|---|---|---|
| `A` | `@` (`marudhartoursindia.com`) | `122.165.226.124` | Main website cPanel par point karta hai |
| `CNAME` | `www` (`www.marudhartoursindia.com`) | `marudhartoursindia.com` | `www` traffic ko main domain par laata hai |
| `A` | `cms` (`cms.marudhartoursindia.com`) | `103.235.104.230` | Headless WordPress backend server |
| `A` | `mail` (`mail.marudhartoursindia.com`) | `122.165.226.124` | Email server (cPanel Mail) |
| `MX` | `@` (`marudhartoursindia.com`) | `mail.marudhartoursindia.com` (Priority `0`) | Incoming emails receive karne ke liye |
| `TXT` (SPF) | `@` | `v=spf1 +mx +ip4:122.165.226.124 include:relay.shodns.in ~all` | Outgoing email verification (Spam rokne ke liye) |
| `TXT` (DKIM) | `default._domainkey` | cPanel Email Deliverability RSA Key (`v=DKIM1; k=rsa; ...`) | Email cryptographic signature |
| `TXT` (DMARC) | `_dmarc` | `v=DMARC1; p=none` | Domain email policy |

> **Important:** `cms.marudhartoursindia.com` (`103.235.104.230`) ko **kabhi delete mat kijiyega** jab tak WordPress backend wahan chal raha hai.

---

### B. cPanel Web Server (`122.165.226.124` — LiteSpeed + Node.js)
1. **Web Server:** LiteSpeed Web Server port `80` / `443` par HTTPS requests handle karta hai.
2. **SSL Certificate:** cPanel ke **Let's Encrypt™ SSL** se free trusted certificate installed hai jo **`marudhartoursindia.com`**, **`www.marudhartoursindia.com`**, aur **`mail.marudhartoursindia.com`** teeno ko cover karta hai (auto-renew hota hai).
3. **Node.js Selector App:**
   - **Node.js Version:** `20.20.2`
   - **Application Mode:** `Production` (`NODE_ENV=production`)
   - **Application Root:** `/home/marudhar/travel-website`
   - **Startup File:** `server.js`
   - **Virtual Environment:** `/home/marudhar/nodevenv/travel-website/20/`
4. **`server.js` kya karta hai?**
   - CommonJS custom Next.js server hai (`next({ dev: false, dir: __dirname, hostname, port })`).
   - `process.env.PORT` ko safely handle karta hai (numeric port ho ya LiteSpeed UNIX socket path).
   - Har incoming web request ko Next.js request handler (`app.getRequestHandler()`) ko forward karta hai.

---

## 3. Environments Aur Environment Variables (Kaun-Kaun Se Environments Connect Hain?)

Is project mein **4 main environments** kaam karte hain:

### Environment 1: Local Development (Aapka PC / VS Code)
- **URL:** `http://localhost:3000` (`npm run dev`)
- **Config File:** Project root ki `.env` file *(Note: `.env` mein local tokens kabhi GitHub par commit/push nahi karne chahiye; template ke liye `.env.example` dekhein)*.

### Environment 2: Production Server (EsteemHost cPanel Node.js App)
- **Path:** `/home/marudhar/travel-website`
- **Settings Kahan Hain:** **cPanel -> Setup Node.js App -> Environment variables** (aur backup `.env` file).

| Variable Name | Kahan Use Hota Hai | Purpose |
|---|---|---|
| `NODE_OPTIONS` | cPanel Runtime | `--disable-wasm-trap-handler` — CloudLinux ki 4 GB virtual memory limit par Node 20 ke WebAssembly crash ko rokta hai |
| `NEXT_PUBLIC_SITE_URL` | Frontend & SEO | `https://marudhartoursindia.com` (Sitemaps, Canonical URLs, JSON-LD Schema) |
| `NEXT_PUBLIC_GOOGLE_SHEET_API` | Server + `/admin` | Google Apps Script Web App URL (Packages, Destinations, Blogs, Settings ke liye) |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Frontend Forms | Formspree endpoint (Contact, Custom Package & Tour Inquiry forms submit karne ke liye) |
| `NEXT_PUBLIC_WORDPRESS_URL` | Server Data Fallback | `https://cms.marudhartoursindia.com` (Optional headless WP REST API) |
| `GITHUB_MEDIA_TOKEN` | Server Only (`/api/upload`, `/api/media`) | GitHub Personal Access Token (Admin uploads ko automatically GitHub `master` par commit karne ke liye) |
| `GITHUB_MEDIA_OWNER` | Server Only | `marudhartoursindia` |
| `GITHUB_MEDIA_REPO` | Server Only | `-Treval_website` |
| `GITHUB_MEDIA_BRANCH` | Server Only | `master` |
| `MEDIA_UPLOAD_DIR` *(Optional)* | Server Only | Agar default `./uploads` ke alawa koi custom disk path rakhna ho |

> **Security Rule:** `GITHUB_MEDIA_TOKEN` aur FTP passwords ko **kabhi bhi code ya `.md` / public repo mein plain text mein commit na karein** — yeh hamesha cPanel Environment Variables aur GitHub Repository Secrets mein hi rahte hain.

### Environment 3: GitHub Actions CI/CD Runner (`ubuntu-latest`)
- **Workflow File:** `.github/workflows/cpanel-build.yml`
- **Kyu Banaya Gaya:** Shared cPanel server par 4 GB virtual memory limit (`ulimit -v`) aur `NPROC` thread limits ki wajah se Next.js 16 build wahan fail ho jata hai. Isliye build GitHub Actions ke Linux runner par exactly `/home/marudhar/travel-website` path par banta hai aur FTP se cPanel par bheja jata hai.
- **GitHub Repository Secrets (`Settings -> Secrets and variables -> Actions`):**
  - `FTP_SERVER` → `122.165.226.124`
  - `FTP_USERNAME` → `deploy@marudhartoursindia.com` (Directory locked to `/home/marudhar/travel-website`)
  - `FTP_PASSWORD` → FTP account password
  - `FTP_REMOTE_DIR` → `/`

### Environment 4: External Cloud Backends (CMS & Forms)
1. **Google Sheets + Apps Script (`google-sheet-db.js`):** Primary serverless CMS database (`packages`, `destinations`, `blogs`, `testimonials`, `faqs`, `gallery`, `settings`).
2. **Formspree:** Inquiry & contact email forwarding service.
3. **WordPress (`cms.marudhartoursindia.com`):** Optional/legacy headless WP backend (`headless-travel-cms.php`).

---

## 4. Poora Work Kaise Chalta Hai? (Daily Workflows)

### Workflow A: Jab Koi Visitor Website Kholta Hai
1. Browser `https://marudhartoursindia.com` request bhejta hai → HioxIndia DNS IP `122.165.226.124` deta hai.
2. LiteSpeed HTTPS SSL verify karke request `server.js` (Node.js) ko deta hai.
3. Next.js SSR (`src/app/page.tsx`, `/packages`, `/destinations`, etc.) **Google Sheets API** (`src/lib/api.ts`) se fresh data fetch karke page render karta hai.
4. **Images:** `next.config.ts` mein `images: { unoptimized: true }` set hai (taaki cPanel CPU par `/_next/image` hang na ho), isliye saari images seedha `/api/media/...`, `/public/...`, aur `images.unsplash.com` se turant load hoti hain.

### Workflow B: Jab Admin `/admin` Se Photo/Video ya Tour Update Karta Hai (Zero Deploy Needed!)
1. **Tour / Text / Price / Settings Edit:** `/admin` page `/api/admin` ke through seedha **Google Apps Script (`google-sheet-db.js`)** par data save karta hai. Site reload par turant update dikhta hai.
2. **Photo / Video Upload (`POST /api/upload`):**
   - `src/lib/mediaStorage.ts` file ko validate karta hai (Max 20 MB; Allowed images: JPG, PNG, WEBP, AVIF, GIF; Allowed videos: MP4, WEBM, MOV, M4V, OGG).
   - File ko **server disk** par `/home/marudhar/travel-website/public/uploads/images/` (ya `videos/`) mein save karta hai.
   - Saath hi `GITHUB_MEDIA_TOKEN` se file ko **GitHub `master` branch** (`public/uploads/...`) par auto-commit karta hai (`githubSynced: true`), taaki future code deploys mein bhi media safe rahe.
   - Return URL hota hai: `/api/media/images/<filename>`.
   - **Smart Fallback (`GET /api/media/[...path]`):** Pehle server disk (`public/uploads/`) se fast stream karta hai (with HTTP Range/206 video support); agar disk par file na mile to `raw.githubusercontent.com` se fetch kar leta hai.
   - *(Note: `public/uploads/**` commits par GitHub Actions rebuild trigger nahi hota kyunki `paths-ignore` laga hua hai.)*

### Workflow C: Jab Developer Code Change Karke GitHub Par Push Karta Hai (Auto-Deploy)
1. Developer apne PC par `src/`, `public/`, CSS, ya config edit karke **`git commit` + `git push origin master`** (ya VS Code **Sync Changes**) karta hai.
2. **GitHub Actions (`Build and Deploy to cPanel`)** apne-aap start hota hai:
   - Ubuntu Linux par Node `20` setup karta hai aur `/home/marudhar/travel-website` directory structure mein `npm ci` + `npx next build --webpack` run karta hai.
   - `.next` (cache hata kar), `src/`, `scripts/`, `public/` (live `public/uploads` ko delete kiye bina!), aur root config files (`server.js`, `next.config.ts`, `package.json`, etc.) ko **`lftp`** (FTP/FTPS with `--env-password`) se cPanel par upload karta hai.
   - Backup ke liye `cpanel-dot-next` ZIP artifact bhi 7 din ke liye save karta hai.
   - Aakhir mein cPanel par **`tmp/restart.txt`** update karta hai, jisse **LiteSpeed apne-aap Node.js app ko restart kar deta hai**.
3. **Sirf 1 Exception:** Agar kabhi aap `package.json` mein koi **naya npm package** (`npm install ...`) add karein, to push ke baad 1 baar **cPanel -> Setup Node.js App -> `Run NPM Install`** click karna hoga (kyunki `node_modules` FTP se upload nahi hota).

---

## 5. Technical Stack: Languages, Libraries, Plugins & Third-Party Tools

### A. Languages Used
| Language | Files / Kahan Use Hui | Role |
|---|---|---|
| **TypeScript (`.ts`, `.tsx`)** | `src/app/**`, `src/components/**`, `src/lib/**`, `next.config.ts` | Main frontend UI, pages, API routes, types & config |
| **JavaScript (`.js`, `.mjs`)** | `server.js`, `google-sheet-db.js`, `scripts/migrate-blob-media.mjs`, `postcss.config.mjs`, `eslint.config.mjs` | Custom server, Google Apps Script DB, media migration script, build tooling |
| **CSS (Tailwind CSS v4)** | `src/app/globals.css` | Styling & responsive design |
| **PHP** | `headless-travel-cms.php` | Custom WordPress backend plugin |
| **YAML** | `.github/workflows/cpanel-build.yml` | GitHub Actions CI/CD pipeline |
| **Bash / POSIX Shell** | Inside GitHub Actions (`lftp`, `zip`, `node -e`) | Automated build, packaging, and FTP deployment |
| **JSON** | `package.json`, `tsconfig.json`, `site.webmanifest` | Dependencies, TypeScript compiler options, PWA manifest |

### B. Frameworks, Packages & Libraries (`package.json`)
- **Core Framework:** `next` (`16.2.9`), `react` (`19.2.4`), `react-dom` (`19.2.4`)
- **UI & Styling:** `tailwindcss` (`^4`), `@tailwindcss/postcss` (`^4`), `framer-motion` (`^12.40.0` animations), `lucide-react` (`^1.18.0` icons), `clsx` (`^2.1.1`), `tailwind-merge` (`^3.6.0`)
- **Forms & Validation:** `react-hook-form` (`^7.79.0`), `@hookform/resolvers` (`^5.4.0`), `zod` (`^4.4.3`)
- **PDF Generation:** `jspdf` (`^4.2.1`) — itinerary / package PDF download ke liye
- **Fonts:** `next/font/google` (`Inter`, `Playfair_Display`, `Plus_Jakarta_Sans`, `Averia_Serif_Libre`, `Kaushan_Script`)
- **Legacy Migration Package:** `@vercel/blob` (`^2.4.1`) — purane Vercel Blob images ko `scripts/migrate-blob-media.mjs` (`npm run migrate:media`) se `public/uploads/` mein migrate karne ke liye use hua tha *(Vercel hosting ab removed hai)*.
- **Dev Tooling:** `typescript` (`^5`), `eslint` (`^9`), `eslint-config-next` (`16.2.9`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`)

### C. Custom Plugins, Scripts & Third-Party Services
1. **WordPress Plugin (`headless-travel-cms.php`):** Custom PHP plugin ("Headless Travel CMS Extender") jo WordPress mein Custom Post Types (`destination`, packages, testimonials, FAQs) aur REST API meta fields expose karta hai.
2. **Google Apps Script (`google-sheet-db.js`):** Google Sheets ko headless REST API database ki tarah chalata hai.
3. **EsteemHost cPanel + LiteSpeed + CloudLinux Node.js Selector:** Production hosting, Node process manager, aur SSL (`Let's Encrypt™ SSL`).
4. **HioxIndia / OrderBox DNS:** Domain DNS & Email (`MX`/`SPF`/`DKIM`/`DMARC`) control panel.
5. **GitHub + GitHub Actions:** Source control, media auto-backup (`GitHub Contents API`), Linux `.next` build (`ubuntu-latest`), aur `lftp` FTP auto-deploy.
6. **Formspree:** Website inquiries aur contact forms ko email par deliver karne ke liye.
7. **Unsplash (`images.unsplash.com`):** External stock travel imagery CDN.

---

## 6. Key Routes Map (`src/app/`)

- **Public Pages:** `/`, `/about`, `/packages`, `/packages/[slug]`, `/destinations`, `/destinations/[slug]`, `/same-tour`, `/same-tour/[slug]`, `/golden-triangle`, `/taj-varanasi`, `/taj-khajuraho-varanasi`, `/travel-guide`, `/gallery`, `/blog`, `/blog/[slug]`, `/custom-package`, `/contact`
- **Admin CMS:** `/admin`
- **API Routes:**
  - `GET` / `POST` `/api/admin` — Google Sheet CMS proxy
  - `POST /api/upload` — Admin media upload (Disk + GitHub auto-sync)
  - `GET /api/media/[...path]` — Media streaming with HTTP Range (`206`) + GitHub fallback
  - `GET /api/search-index` — Location search autocomplete index
  - `/robots.txt` (`src/app/robots.ts`)

---

## 7. Important Rules & Troubleshooting Notes (Future Reference)

1. **`images: { unoptimized: true }` mat hatayein:** `next.config.ts` mein yeh setting cPanel par `/_next/image` CPU/WASM freeze aur `503` error ko rokne ke liye zaroori hai.
2. **`NODE_OPTIONS=--disable-wasm-trap-handler` mat hatayein:** cPanel Environment variables mein yeh flag Node 20 ke 4 GB virtual-memory limit crash ko rokta hai.
3. **cPanel UI se `Run JS script -> build` mat chalayein:** Shared cPanel par memory/network limits ki wajah se build GitHub Actions par hi run hota hai.
4. **ModSecurity / `406 Not Acceptable`:** Server firewall raw `curl` requests ko `/api/upload` par block kar sakta hai, lekin normal web browsers (Chrome, Edge, Safari) aur `/admin` UI se upload bilkul normal kaam karta hai.
5. **Email Accounts Chalu Karne Ke Liye (Future):** cPanel -> **Email Accounts** mein email (e.g. `info@marudhartoursindia.com`) banayein aur **Email Routing** ko **`Local Mail Exchanger`** par set karein — baaki DNS (`MX`, `SPF`, `DKIM`, `DMARC`) aur `mail` SSL pehle se ready hain.
