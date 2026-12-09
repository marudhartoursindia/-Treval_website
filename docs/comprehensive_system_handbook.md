# Marudhar Tours India: Comprehensive System Handbook

This handbook serves as the definitive reference guide for developers, administrators, and maintainers of the **Marudhar Tours India** website. It covers technical architecture, schemas, guides, and workflows.

---

## Table of Contents
1. [API Documentation](#1-api-documentation)
2. [Component Documentation](#2-component-documentation)
3. [Hooks Documentation](#3-hooks-documentation)
4. [Utility Documentation](#4-utility-documentation)
5. [Database Schema](#5-database-schema)
6. [Google Sheet Schema](#6-google-sheet-schema)
7. [Form Flow](#7-form-flow)
8. [Booking Flow Diagram](#8-booking-flow-diagram)
9. [Admin Flow Diagram](#9-admin-flow-diagram)
10. [Security Practices](#10-security-practices)
11. [Backup & Restore Guide](#11-backup--restore-guide)
12. [Monitoring & Logging](#12-monitoring--logging)
13. [Versioning & CI/CD](#13-versioning--cicd)
14. [Maintenance & Support Guide](#14-maintenance--support-guide)
15. [Release Checklist](#15-release-checklist)

---

## 1. API Documentation

The application runs serverless Next.js API Routes (Route Handlers) to interact with backends and external storage securely.

### A. Admin Database Proxy Route (`/api/admin`)
* **File Location**: [route.ts](file:///e:/claude/Treval_website/src/app/api/admin/route.ts)
* **Description**: Acts as a CORS proxy between the frontend client and the Google Apps Script Web App database.

| Method | Endpoint | Query Params | Request Body | Response |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/admin` | `endpoint` (optional) | None | JSON object containing all tables (packages, blogs, faqs, etc.) |
| **POST** | `/api/admin` | `endpoint` (optional) | `{ token: string, sheet: string, action: string, data: any }` | `{ success: boolean, data?: any, error?: string }` |

### B. File Upload Route (`/api/upload`)
* **File Location**: [route.ts](file:///e:/claude/Treval_website/src/app/api/upload/route.ts)
* **Description**: Uploads media files directly to Vercel Blob Storage.

| Method | Endpoint | Form Data | Response |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/upload` | `file`: File Object | `{ url: "https://...public-blob-url..." }` |

---

## 2. Component Documentation

The application follows an atomic-like design system grouped inside `src/components`.

### UI Components (`src/components/ui/`)
1. **[Button.tsx](file:///e:/claude/Treval_website/src/components/ui/Button.tsx)**: Custom premium button variants (`default`, `outline`, `ghost`, `link`) with dynamic states.
2. **[Accordion.tsx](file:///e:/claude/Treval_website/src/components/ui/Accordion.tsx)**: Interactive collapsible content lists, used extensively for FAQs.
3. **[Skeleton.tsx](file:///e:/claude/Treval_website/src/components/ui/Skeleton.tsx)**: Visual placeholders for loading states.

### Feature Components
1. **Layout**:
   * **[Header.tsx](file:///e:/claude/Treval_website/src/components/layout/Header.tsx)**: Navigation bar featuring scrolling detection and responsive mobile drawer.
   * **[Footer.tsx](file:///e:/claude/Treval_website/src/components/layout/Footer.tsx)**: Global footer containing address, dynamic sitemap links, and brand info.
   * **[FloatingButtons.tsx](file:///e:/claude/Treval_website/src/components/layout/FloatingButtons.tsx)**: Floating quick action triggers (WhatsApp chat and Back-to-Top button).
   * **[HeroSlideshow.tsx](file:///e:/claude/Treval_website/src/components/layout/HeroSlideshow.tsx)**: Dynamic fade slideshow on the homepage with curated destination images.
2. **Packages**:
   * **[PackagesClient.tsx](file:///e:/claude/Treval_website/src/components/package/PackagesClient.tsx)**: Client-side listing component with live search and Category/Duration/Price filtering.
   * **[InquiryForm.tsx](file:///e:/claude/Treval_website/src/components/package/InquiryForm.tsx)**: Standard booking inquiry form built with React Hook Form and validated with Zod.

---

## 3. Hooks Documentation

The codebase does not define custom React hooks (e.g. `useSomething`). Instead, it relies on:
1. **`useForm` (from `react-hook-form`)**: Managed form state validation for `InquiryForm` and `ContactForm`.
2. **`useSearchParams` / `useRouter` / `usePathname` (from `next/navigation`)**: Client routing and URL query parameter tracking.
3. **React standard hooks**: `useState`, `useEffect`, `useRef`, and `useMemo` for interactive UI states and filter calculations.

---

## 4. Utility Documentation

### A. General Utilities (`src/lib/utils.ts`)
* **`cn(...inputs)`**: Helper combining `clsx` and `tailwind-merge` for conditionally combining CSS class names safely.
* **`formatPrice(price)`**: Formats numeric prices as local currency structures.

### B. SEO & Schema Generators (`src/lib/seo.ts`)
Creates structured JSON-LD data for search engines.

* **`getTravelAgencySchema()`**: Generates high-level structural data about the Marudhar Tours India organization.
* **`getTripSchema(pkg)`**: Generates JSON-LD schema for package itineraries.
* **`getDestinationSchema(dest)`**: Structural markup for attractions and destinations.
* **`getFAQPageSchema(faqs)`**: Google Rich Snippet markup for FAQ answers.
* **`getBlogSchema(post)`**: Publisher schema for blog posts.

---

## 5. Database Schema

The system utilizes a dual-backend structure:
1. **Primary Database (Google Sheets)**: Real-time CRUD.
2. **Secondary/Fallback Database (WordPress REST API / Local Mock Data)**: Static data fallbacks in case of API timeouts.

Data models are defined as TypeScript interfaces in [api.ts](file:///e:/claude/Treval_website/src/lib/api.ts).

### Data Relationships
```mermaid
erDiagram
    DESTINATION {
        int id PK
        string slug
        string title
        string best_time_to_visit
    }
    TRAVEL_PACKAGE {
        int id PK
        int destination_id FK
        string slug
        string title
        float price
        string duration
    }
    BLOG {
        int id PK
        string slug
        string title
        string date
    }
    DESTINATION ||--o{ TRAVEL_PACKAGE : contains
```

---

## 6. Google Sheet Schema

In `google-sheet-db.js`, the relational tables are mapped to tabs in Google Sheets. Every column corresponds to an attribute. Array/Object values are stored as JSON-stringified representations.

| Table Name (Sheet Tab) | Columns / Headers | DataType & Notes |
| :--- | :--- | :--- |
| **packages** | `id`, `slug`, `title`, `content`, `excerpt`, `featured_media_url`, `duration`, `price`, `discount_price`, `highlights`, `overview`, `day_wise_itinerary`, `included_services`, `excluded_services`, `hotel_information`, `transportation_information`, `faq`, `map_location`, `booking_cta`, `gallery_images`, `destination_id`, `categories_names`, `seo_title`, `seo_description` | `day_wise_itinerary` (JSON Array), `highlights`/`included_services`/`excluded_services`/`gallery_images` (JSON String Array), `price` (Number) |
| **destinations** | `id`, `slug`, `title`, `content`, `excerpt`, `featured_media_url`, `gallery`, `popular_attractions`, `best_time_to_visit`, `travel_tips` | `gallery`/`popular_attractions`/`travel_tips` (JSON String Array) |
| **blogs** | `id`, `slug`, `title`, `content`, `excerpt`, `featured_media_url`, `date`, `categories_names`, `tags_names`, `seo_title`, `seo_description` | `date` (ISO Date String) |
| **testimonials**| `id`, `title`, `content`, `rating`, `location`, `photo` | `rating` (Number 1-5) |
| **faqs** | `id`, `title`, `answer`, `category` | General FAQs |
| **gallery** | `id`, `title`, `image_url`, `category`, `created_at` | Image showcase items |

---

## 7. Form Flow

User interactions on contact and custom package inquiries are sent via Formspree.

```mermaid
sequenceDiagram
    participant User as Client Browser
    participant JS as Frontend Validation (Zod)
    participant Formspree as Formspree API
    participant Mail as Admin Email

    User->>JS: Enters Info & Clicks Submit
    alt Invalid Inputs
        JS-->>User: Renders Red Inline Errors
    else Valid Form
        JS->>Formspree: POST Request (Payload)
        alt Success
            Formspree-->>JS: 200 OK
            JS-->>User: Shows Animated Success Screen
            Formspree->>Mail: Dispatches Instant Email Notification
        else Failure
            Formspree-->>JS: 400/500 Error
            JS-->>User: Displays Error Modal
        end
    end
```

---

## 8. Booking Flow Diagram

For custom package planning, users use the Bespoke Planner.

```mermaid
flowchart TD
    Start([User starts Custom Package Builder]) --> SelectCities[Select Cities to Visit]
    SelectCities --> SetDuration[Choose Duration & Travelers Count]
    SetDuration --> HotelPref[Choose Hotel Rating Class]
    HotelPref --> PersonalDetails[Fill Name, Phone, Email & Date]
    PersonalDetails --> Submit[Submit to Formspree]
    Submit --> Success[Success Modal Shown]
    Submit --> Alert[Email Sent to Office Staff]
    Alert --> Contact[Staff Contacts User within 24h with Custom Itinerary]
```

---

## 9. Admin Flow Diagram

Administrators manage database contents securely from the panel `/admin`.

```mermaid
flowchart TD
    Login[Admin Portal Login /admin] --> AuthCheck{Enter password}
    AuthCheck -->|Correct| StoreSession[Save local session]
    AuthCheck -->|Incorrect| ShowError[Access Denied]
    
    StoreSession --> FetchData[Fetch Sheets via Proxy GET /api/admin]
    FetchData --> Dashboard[Render Data Tables]
    
    Dashboard --> CreateUpdate[Create / Edit item]
    CreateUpdate --> SubmitChange[POST to Proxy /api/admin]
    SubmitChange --> ValidateToken{Verify SECRET_TOKEN}
    
    ValidateToken -->|Match| CommitSheet[Google Sheets API update]
    ValidateToken -->|Mismatch| ErrorResponse[Unauthorized Action]
    
    CommitSheet --> RefreshData[Reload UI View]
```

---

## 10. Security Practices

### Current Architecture Recommendations
> [!IMPORTANT]
> To protect administrative credentials, transition all verification steps to server-side operations (Next.js route handlers) to prevent exposing the credentials in Javascript client bundles.

1. **Environment Separation**: Do not prefix secure database tokens with `NEXT_PUBLIC_` inside `.env`.
2. **Access Control**: Configure Apps Script deployments with strict Token/API verification to filter invalid requests.
3. **SSL/HTTPS**: Ensure HTTPS is enforced by Vercel on all connection endpoints.

---

## 11. Backup & Restore Guide

### Backup Procedure
1. Open the Google Sheet connected to your project.
2. Select **File > Download > Microsoft Excel (.xlsx)** or **Comma Separated Values (.csv)**.
3. Save the downloaded spreadsheet in a secure cloud storage backup folder.
4. Periodically copy the Apps Script source code from [google-sheet-db.js](file:///e:/claude/Treval_website/google-sheet-db.js) into your local repository to back up logic changes.

### Restore Procedure
1. Create a blank Google Sheet.
2. Go to **Extensions > Apps Script**, paste [google-sheet-db.js](file:///e:/claude/Treval_website/google-sheet-db.js), and deploy as a Web App.
3. Update the `SPREADSHEET_ID` in the Apps Script variables.
4. Run the `setupDatabase` function in the script editor to regenerate empty sheets with headers.
5. Import raw data rows from the backup spreadsheets.

---

## 12. Monitoring & Logging

### Monitoring
* **Vercel Analytics**: Tracks site traffic, core web vitals, and page speeds.
* **Google Cloud Console Dashboard**: Monitors the execution rate and quota limits of the deployed Google Apps Script web app.

### Logging
* **Vercel Runtime Logs**: View Serverless function invocations and API error status codes.
* **Apps Script Executions Log**: Under the Extensions script editor, view detailed console print outputs of write errors.

---

## 13. Versioning & CI/CD

### Versioning Policy
* **Semantic Versioning (SemVer)**: `vMAJOR.MINOR.PATCH`
* **Branches**:
  * `main`: Stable release branch.
  * `dev`: Development and integrations branch.

### CI/CD Pipeline (Vercel)
* **Previews**: Git commits on development branches automatically trigger staging builds.
* **Production Deployment**: Merging into the `main` branch triggers an automated build and updates live sitemaps.

---

## 14. Maintenance & Support Guide

### Dependencies Update
To keep NPM dependencies up to date:
```bash
npm update
```

### Bug Reporting Lifecycle
1. Identify bug (Console error log / Vercel dashboard).
2. Create ticket with stack trace and environment configuration details.
3. Reproduce issue locally.
4. Deploy correction patch.

---

## 15. Release Checklist

Prior to launching any updates to production:
- [ ] Confirm no administrative secrets contain the `NEXT_PUBLIC_` prefix.
- [ ] Test the inquiry form submission and verify emails are delivered.
- [ ] Execute `npm run build` to verify there are no TypeScript compiler warnings.
- [ ] Verify that Google Sheets and WordPress fallbacks respond correctly.
- [ ] Validate sitemap entries are generated and pages have SEO tags.
