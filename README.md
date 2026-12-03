# Marudhar Tours India (MTI) — Enterprise Portal

Welcome to the official repository of the **Marudhar Tours India** web application. This platform delivers bespoke Rajasthan & India tour package browsing, custom itinerary planning, destination guides, photo galleries, travel blogs, and content management backed by Google Sheets / Headless WordPress with local mock fallbacks.

---

## 1. System & Architecture

The application is built on **Next.js 16 (App Router)** with **React 19**, **TypeScript**, and **Tailwind CSS v4**, using a serverless proxy architecture to connect with Google Sheets, Headless WordPress, Formspree, and Vercel Blob.

```mermaid
graph TD
    User([End User / Client]) <-->|HTTPS| Vercel[Vercel Frontend CDN]
    subgraph Vercel Next.js Server
        Vercel <--> RouteProxy[API Proxy: /api/admin]
        Vercel <--> RouteBlob[API Upload: /api/upload]
    end
    RouteProxy <-->|Fetch with SECRET_TOKEN| AppsScript[Google Apps Script Web App]
    AppsScript <-->|CRUD| GoogleSheets[(Google Sheets Database)]
    Vercel <-->|Optional CMS| WordPress[Headless WordPress REST API]
    RouteBlob <-->|put() file stream| VercelBlob[(Vercel Blob Storage)]
    Vercel <-->|Inquiry Submissions| Formspree[Formspree Form Endpoints]
```

* **Frontend**: Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Framer Motion, Lucide React.
* **Forms & PDF**: React Hook Form + Zod validation, jsPDF itinerary/document generation.
* **Content Management**: Google Sheets via Google Apps Script (`google-sheet-db.js`), optional Headless WordPress (`headless-travel-cms.php`), and built-in fallback data in `src/lib/api.ts`.
* **Lead Capturing**: Formspree API integration.
* **Assets Storage**: Vercel Blob storage (`@vercel/blob`).

---

## 2. Directory Structure

```text
├── src/
│   ├── app/                        # App Router Pages & API Routes
│   │   ├── about/                  # About Us Page
│   │   ├── admin/                  # CMS Dashboard Portal
│   │   ├── api/                    # Server-side API Endpoints (/admin, /upload)
│   │   ├── blog/                   # Travel Blog Listings & Articles
│   │   ├── contact/                # Contact Page, Inquiry Form & Office Map
│   │   ├── custom-package/         # Bespoke Itinerary Customizer
│   │   ├── destinations/           # Destination Showcases
│   │   ├── gallery/                # Photo Gallery
│   │   ├── golden-triangle/        # Golden Triangle Tour Page
│   │   ├── packages/               # Travel Packages Listings & Detail Pages
│   │   ├── same-tour/              # Same-Day Tour Pages
│   │   ├── taj-khajuraho-varanasi/ # Taj, Khajuraho & Varanasi Tour Page
│   │   ├── taj-varanasi/           # Taj & Varanasi Tour Page
│   │   ├── travel-guide/           # Travel Guide Pages
│   │   ├── globals.css             # Tailwind v4 Theme & CSS Design Tokens
│   │   └── layout.tsx              # Root Layout, Fonts & Metadata
│   ├── components/                 # Reusable Client/Server React Components
│   │   ├── contact/                # Contact Form Components
│   │   ├── destination/            # Destination Views
│   │   ├── gallery/                # Gallery Components
│   │   ├── home/                   # Homepage Sections & Interactive Views
│   │   ├── layout/                 # Header, Footer, Breadcrumbs, Sliders
│   │   ├── package/                # Package Search Filters & Inquiry Forms
│   │   └── ui/                     # Core UI Components
│   └── lib/                        # API Adapters, Default Data & SEO Schemas
├── public/                         # Static Branding & Media Assets
├── google-sheet-db.js              # Serverless Apps Script Database Controller
├── headless-travel-cms.php         # Optional Headless WordPress CMS Plugin
├── .env.example                    # Environment Variable Template
└── README.md                       # System Overview & Developer Guide
```

---

## 3. Local Setup & Onboarding

Follow these steps to set up the development workspace on your local machine:

### Prerequisites
* Node.js (v18.x or later)
* npm, yarn, or pnpm

### Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/marudhartoursindia/-Treval_website.git
   cd -Treval_website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` in the root directory and update the values as needed:
   ```env
   # Optional Headless WordPress Backend URL (leave blank to use Sheets / local fallback data)
   NEXT_PUBLIC_WORDPRESS_URL=https://your-wordpress-domain.com

   # Live URL of the deployed application (for sitemaps and SEO schemas)
   NEXT_PUBLIC_SITE_URL=https://marudhartoursindia.com

   # Formspree Endpoint for Contact & Custom Package lead capture forms
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id

   # Google Apps Script Web App Endpoint (for Serverless Admin Dashboard CMS)
   NEXT_PUBLIC_GOOGLE_SHEET_API=https://script.google.com/macros/s/your_apps_script_id/exec
   ```

4. **Run the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the portal.

---

## 4. API Integrations

### A. Google Sheets Database Sync
To avoid CORS blockages from web browsers, admin requests to Google Apps Script go through `/api/admin`. This route handles:
* Forwarding authentication payloads.
* Appending and updating data rows in spreadsheet tabs.
* Parsing stringified cells into JSON.

### B. Formspree Email Delivery
User bookings and message inquiries are validated using `Zod` and submitted directly to Formspree, forwarding notifications to the support mailbox.

### C. Vercel Blob Media Upload
Media uploads from the admin portal are handled server-side through `/api/upload` using `@vercel/blob`.

---

## 5. Performance & Accessibility

* **Dynamic Rendering & Fallbacks**: Content routes fetch from WordPress / Google Sheets with resilient fallback data in `src/lib/api.ts`.
* **Next.js Image (`next/image`)**: Images are optimized, resized dynamically, and lazy-loaded.
* **Font Optimization**: Google Fonts (`Playfair Display`, `Inter`, `Plus Jakarta Sans`, `Averia Serif Libre`, `Kaushan Script`) are loaded via `next/font/google` in `src/app/layout.tsx` to minimize layout shift (CLS).
* **Accessibility**: Semantic HTML landmarks (`<main>`, `<nav>`, `<section>`), keyboard focus states, and accessible form labels.

---

## 6. Design System & Styling

Visual tokens and Tailwind CSS v4 theme variables are defined in [src/app/globals.css](src/app/globals.css):

```css
@theme {
  --color-primary: #0B1F3B;
  --color-primary-light: #163660;
  --color-secondary: #C59B27;
  --color-accent: #C59B27;
  --color-accent-light: #FAF9F6;
  --font-playfair: 'Playfair Display', Georgia, serif;
}

:root {
  --background: #FAF9F6;
  --foreground: #1E1E1E;
  --card-bg: #ffffff;
  --border-color: #E2E8F0;
}
```

---

## 7. Verification & Quality Checks

```bash
# Run production build & TypeScript checks
npm run build

# Run TypeScript compiler check
npx tsc --noEmit

# Run ESLint validation checks
npm run lint
```

---

## 8. Deployment Workflow

We use **Vercel** for automated CI/CD deployments:

```mermaid
graph LR
    DevCommit[Developer Commits Code] -->|Git Push| GitHub[GitHub Repository]
    GitHub -->|Trigger Build Hook| VercelCI[Vercel Preview Build]
    VercelCI -->|Verify Code Compiler| TestResult{Build Successful?}
    TestResult -->|No| Reject[Build Failed Notification]
    TestResult -->|Yes| Production[Deploy Live to Production]
```

* **Staging Previews**: Pull requests generate preview deployments.
* **Production Releases**: Pushing or merging code into the `master` branch triggers a production deployment.

---

## 9. Changelog & Release History

### [1.2.0] - 2026-12-03
* Updated Contact page map embed URL (`Prity Guest House`) and aligned default site settings in `src/lib/api.ts` and `src/app/contact/page.tsx`.
* Updated documentation to reflect Next.js 16, Tailwind v4 design tokens, current App Router routes, and the `marudhartoursindia/-Treval_website` repository.

### [1.1.0] - 2026-07-02
* Added Next.js server-side API proxy routes `/api/admin` to resolve client-side CORS issues.
* Configured direct media upload routes targeting Vercel Blob Storage.
* Integrated Zod validations inside the lead capture forms.

### [1.0.0] - 2026-06-25
* Initial launch featuring custom package builders, gallery components, and Google Sheets integration.
