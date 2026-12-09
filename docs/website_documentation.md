# Marudhar Tours India - Website Documentation

Welcome to the technical documentation of the **Marudhar Tours India** website. This document provides a comprehensive overview of the site's architecture, technologies used, codebase structure, and how it handles data flow, lead captures, and administration.

---

## 1. Architecture Overview & Technologies

This is a modern, high-performance, and visually premium travel agency platform.

### Programming Languages
- **TypeScript**: Used for robust, type-safe frontend and backend logic.
- **JavaScript**: Used for minor scripting and utility integrations.
- **CSS**: Utilizes modern **Tailwind CSS v4** to build a luxury design system with smooth transitions and glassmorphism.
- **HTML5**: Structured semantic markup for optimized SEO and accessibility.

### Technology Stack
- **Framework**: **Next.js 16+ (App Router)**
  - Combines server-side rendering (SSR), static site generation (SSG), and client-side interactivity.
- **Styling**: **Tailwind CSS v4** & **Vanilla CSS**
  - Features a custom design palette with primary deep blue (`#0B1F3B`), luxury gold (`#C59B27`), and cream/off-white (`#FAF9F6`) backgrounds.
- **Animations**: **Framer Motion**
  - Delivers high-end, smooth animations (e.g. hero image sliders, interactive tabs, modal fades).
- **Icons**: **Lucide React**
  - Clean, vector-based SVG iconography.
- **Forms & Validation**: **React Hook Form** + **Zod**
  - Schema-based form validation for inquiries and contacts.
- **Storage**: **Vercel Blob Storage**
  - Handles direct image and media uploads from the admin dashboard.

---

## 2. Codebase Structure

Here is how the project directories and key files are structured:

```
├── .env / .env.example       # API keys and environment configurations
├── google-sheet-db.js        # Google Apps Script reference file for spreadsheet integrations
├── headless-travel-cms.php   # Custom WordPress plugin code for Headless CMS integration
├── public/                   # Static assets (favicons, locally stored images)
├── src/
│   ├── app/                  # Next.js App Router folders (Pages & API endpoints)
│   │   ├── about/            # About Us page
│   │   ├── admin/            # Secured serverless admin dashboard
│   │   ├── api/              # Serverless API routes (upload, admin proxies)
│   │   ├── blog/             # Blogs & articles index and dynamic slug pages
│   │   ├── contact/          # Main Contact page
│   │   ├── custom-package/   # Multi-step custom itinerary booking form
│   │   ├── destinations/     # Destination directory and detailed pages
│   │   ├── gallery/          # Visual travel and transport fleet gallery
│   │   ├── golden-triangle/  # Dedicated Golden Triangle tour showcase
│   │   ├── packages/         # Main catalog for tour packages
│   │   ├── layout.tsx        # Root HTML layout with Header, Footer, and Floating buttons
│   │   ├── loading.tsx       # Global premium loading screen
│   │   └── globals.css       # Core design styles, scrollbar customizations, and animations
│   ├── components/           # Reusable React components
│   │   ├── ui/               # Lower-level components (Buttons, Accordion, Card, Skeletons)
│   │   ├── layout/           # Shared layout containers (Header, Footer, FloatingButtons, NetworkStatus)
│   │   └── gallery/ package/ # Page-specific interactive client components
│   └── lib/                  # Utilities and business logic APIs
│       ├── api.ts            # Central data fetcher (integrating Sheets, WordPress, and fallback Mock Data)
│       └── seo.ts            # SEO helper utilities and structured JSON-LD schemas
```

---

## 3. How the Website Works (Feature Workflows)

### A. Data Sourcing & Dual CMS Support
The data layer in [api.ts](file:///e:/claude/Treval_website/src/lib/api.ts) dynamically resolves content (packages, destinations, testimonials, and blogs) using the following priority:
1. **Google Sheets Database**: If `NEXT_PUBLIC_GOOGLE_SHEET_API` is set, the website fetches content directly from a designated Google Sheet.
2. **Headless WordPress CMS**: If `NEXT_PUBLIC_WORDPRESS_URL` is set, it communicates with a WordPress instance running the companion [headless-travel-cms.php](file:///e:/claude/Treval_website/headless-travel-cms.php) plugin.
3. **Local Fallback Data**: If no database endpoint is specified or a network error occurs, it falls back to rich, built-in mock objects to prevent site crashes.

### B. Lead Capture & Form Submissions
- **Contact Forms** and **Custom Package Planners** utilize a dual notifications approach:
  - Leads are sent to **Formspree** via `NEXT_PUBLIC_FORMSPREE_ENDPOINT` for instant email alerts.
  - Simultaneously, leads are logged into a **Google Sheet database** utilizing the Google Apps Script deployment URL.

### C. Secured Admin Dashboard
- Located at [/admin](file:///e:/claude/Treval_website/src/app/admin/page.tsx).
- Admins can authenticate securely using a query parameter or token input.
- Displays incoming booking inquiries, customer details, and custom package preferences.
- Integrates with **Vercel Blob Storage** to let administrators upload new gallery or package images directly from their browser.

### D. Offline Safety & Network Detection
- The site renders [NetworkStatus.tsx](file:///e:/claude/Treval_website/src/components/layout/NetworkStatus.tsx) globally inside the body.
- It detects browser state updates:
  - If a user loses internet connectivity, they receive a styled warning toast at the top indicating some features (like form submissions) are unavailable.
  - When connection is restored, a success notification fades into view and automatically disappears after 4 seconds.
