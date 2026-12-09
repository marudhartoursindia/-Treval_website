import { TravelPackage, Destination, Blog, FAQ } from "./api";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://marudhartoursindia.com"
).replace(/\/+$/, "");

export function toAbsoluteUrl(url?: string, fallbackPath = "/bikaner.jpg"): string {
  const value = (url || "").trim();
  if (!value) return `${SITE_URL}${fallbackPath}`;
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  const normalized = value.startsWith("/") ? value : `/${value}`;
  return `${SITE_URL}${normalized}`;
}

export function stripHtml(html?: string): string {
  return (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function getTravelAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Marudhar Tours India",
    "image": `${SITE_URL}/logo.png`,
    "logo": `${SITE_URL}/logo.png`,
    "@id": `${SITE_URL}/#agency`,
    "url": SITE_URL,
    "telephone": "+91-95095-99502",
    "email": "info@marudhartoursindia.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "P.No.2, Kamal Gatta Colony, Talkatora Road",
      "addressLocality": "Jaipur",
      "addressRegion": "Rajasthan",
      "postalCode": "302002",
      "addressCountry": "IN",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 26.931326,
      "longitude": 75.82338,
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      "opens": "09:00",
      "closes": "20:00",
    },
    "sameAs": [
      "https://www.facebook.com/MarudharToursIndia/",
      "https://www.instagram.com/marudhartoursindia/",
      "https://twitter.com/marudhartours",
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    "name": "Marudhar Tours India",
    "url": SITE_URL,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/packages?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": toAbsoluteUrl(item.path, "/"),
    })),
  };
}

export function getTripSchema(pkg: TravelPackage, basePath = "/packages") {
  const price = pkg.meta.discount_price || pkg.meta.price;
  const tripUrl = `${SITE_URL}${basePath}/${pkg.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Trip",
    "name": pkg.title.rendered,
    "description": pkg.meta.seo_description || stripHtml(pkg.excerpt.rendered),
    "url": tripUrl,
    "image": toAbsoluteUrl(pkg.featured_media_url),
    "provider": {
      "@type": "TravelAgency",
      "name": "Marudhar Tours India",
      "url": SITE_URL,
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "USD",
      "price": price,
      "priceValidUntil": "2027-12-31",
      "url": tripUrl,
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-01-01",
    },
    "itinerary": pkg.meta.day_wise_itinerary.map((day) => ({
      "@type": "ListItem",
      "position": day.day,
      "item": {
        "@type": "TouristAttraction",
        "name": day.title,
        "description": stripHtml(day.description),
      },
    })),
  };
}

export function getDestinationSchema(dest: Destination) {
  const destUrl = `${SITE_URL}/destinations/${dest.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    "name": dest.title.rendered,
    "description": stripHtml(dest.excerpt.rendered),
    "url": destUrl,
    "image": toAbsoluteUrl(dest.featured_media_url),
    "touristType": "Leisure, Culture, Luxury",
    "containedInPlace": {
      "@type": "Place",
      "name": dest.title.rendered,
    },
  };
}

export function getFAQPageSchema(faqs: FAQ[] | { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => {
      const isPostFaq = "title" in faq;
      return {
        "@type": "Question",
        "name": isPostFaq ? faq.title.rendered : faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": stripHtml(isPostFaq ? faq.meta.answer : faq.answer),
        },
      };
    }),
  };
}

export function getBlogSchema(post: Blog) {
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title.rendered,
    "url": postUrl,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": postUrl,
    },
    "image": toAbsoluteUrl(post.featured_media_url),
    "datePublished": post.date,
    "author": {
      "@type": "Organization",
      "name": "Marudhar Tours India",
    },
    "publisher": {
      "@type": "Organization",
      "name": "Marudhar Tours India",
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/logo.png`,
      },
    },
    "description": post.meta?.seo_description || stripHtml(post.excerpt.rendered),
  };
}
