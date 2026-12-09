# Project Report: Marudhar Tours India Website Configuration

This document provides a summary of the website modifications, newly added features, Vercel storage configuration, and active environment variables.

---

## 1. Added Features & Customizations

### Floating Contact Buttons
- **LINE Messenger [NEW]**: Integrated a floating chat button with official LINE branding (`#06C755`) linking directly to the ID:
  - URL: `https://line.me/ti/p/~japani_tour_guide`
  - Location: [FloatingButtons.tsx](file:///e:/claude/Treval_website/src/components/layout/FloatingButtons.tsx)
- **WhatsApp**: Floating button linking to `https://wa.me/919509599502`.
- **Tawk.to Live Chat**: Toggle-able live support chat widget.

### Spacing & Layout Optimization
- Unified page containers across catalog and standard pages to a clean `max-w-[1600px]`.
- Verified and optimized responsive rendering across desktop (1440px) and mobile viewport sizes (375px).

### Lead & Inquiry Management
- **Formspree**: Connected contact and custom package booking submissions.
- **Serverless Admin Dashboard**: Secured dashboard with a token verification system that displays incoming inquiries.

---

## 2. Vercel Blob Storage

A dedicated **Vercel Blob Storage** instance has been configured for the project to handle client-side and admin panel media uploads.
- **API Handler**: [route.ts](file:///e:/claude/Treval_website/src/app/api/upload/route.ts) handles files and communicates with Vercel's Cloud storage securely using credentials.
- **Key Credentials**:
  - `BLOB_STORE_ID`: Connects to your specific Vercel storage bucket.
  - `BLOB_WEBHOOK_PUBLIC_KEY`: Verifies upload request hooks safely.

---

## 3. Active Environment Variables Configuration

These variables are defined in the local `.env` and replicated in your Vercel Project Dashboard under **Settings > Environment Variables**:

| Variable Key | Purpose | Active Endpoint/URL |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Base production URL for generating structured JSON-LD data and sitemaps. | `https://marudhartoursindia.com` |
| `NEXT_PUBLIC_GOOGLE_SHEET_API` | Apps Script URL to store user inquiries in Google Sheets. | Set to deployment script web app url |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Form submission endpoint for email notifications. | `https://formspree.io/f/xnjkdngz` |
| `BLOB_STORE_ID` | Storage bucket identifier. | Configured on Vercel |
| `BLOB_WEBHOOK_PUBLIC_KEY` | Storage security webhook verification key. | Configured on Vercel |
| `NEXT_PUBLIC_WORDPRESS_URL` | (Optional) Headless CMS backend endpoint. | `https://your-wordpress-domain.com` |

---
*Report last updated: June 26, 2026*
