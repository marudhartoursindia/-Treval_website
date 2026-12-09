import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans, Averia_Serif_Libre, Kaushan_Script } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { NetworkStatus } from "@/components/layout/NetworkStatus";
import { FaviconLoader } from "@/components/layout/FaviconLoader";
import { getTravelAgencySchema, getWebSiteSchema, SITE_URL } from "@/lib/seo";
import { DesignProvider } from "@/context/DesignContext";
import { getSiteSettings, getDestinations, getTravelPackages } from "@/lib/api";
import { buildSearchIndex } from "@/lib/searchLocations";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-modern-sans",
  subsets: ["latin"],
  display: "swap",
});

const averiaSerif = Averia_Serif_Libre({
  variable: "--font-modern-serif",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const kaushanScript = Kaushan_Script({
  variable: "--font-modern-script",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const ogImageUrl = `${SITE_URL}/bikaner.jpg`;
  return {
    title: {
      template: "%s | Marudhar Tours India",
      default: settings.seo_title || "Marudhar Tours India - Luxury Custom India Tour Packages",
    },
    description: settings.seo_description || "Bespoke luxury tour packages and private custom itineraries across India for travelers from the USA, UK, Japan, Switzerland, France, and Italy. Discover Rajasthan, Taj Mahal, Varanasi, and hidden gems with native expert guides.",
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: "/" },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: settings.seo_title || "Marudhar Tours India",
      description: settings.seo_description || "Bespoke travel itineraries, private tours & desert safaris to Rajasthan and major Indian destinations.",
      url: SITE_URL,
      siteName: "Marudhar Tours India",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "Marudhar Tours India - Luxury Rajasthan & India Tours",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seo_title || "Marudhar Tours India",
      description: settings.seo_description || "Bespoke travel itineraries, private tours & desert safaris to Rajasthan and major Indian destinations.",
      images: [ogImageUrl],
    },
    appleWebApp: {
      capable: true,
      title: "Marudhar Tours India",
      statusBarStyle: "default",
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      ],
      shortcut: ["/favicon.ico"],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    manifest: "/site.webmanifest",
    verification: {
      google: "jgaL8PPdd-p7ibyX_D9LloAOqRvbFtdFNMWxKaaNdvE",
    },
  };
}

// Separate viewport export — required by Next.js 16+
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1F3B" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = getTravelAgencySchema();
  const websiteSchema = getWebSiteSchema();
  const [settings, destinations, packages] = await Promise.all([
    getSiteSettings(),
    getDestinations(),
    getTravelPackages(),
  ]);
  const initialSearchItems = buildSearchIndex(destinations, packages);

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${plusJakarta.variable} ${averiaSerif.variable} ${kaushanScript.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Cross-browser compatibility meta tags */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="format-detection" content="telephone=no, date=no, email=no, address=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Script
          id="google-translate-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              function googleTranslateElementInit() {
                try {
                  if (window.google && window.google.translate) {
                    new window.google.translate.TranslateElement({
                      pageLanguage: 'en',
                      autoDisplay: false
                    }, 'google_translate_element');
                  }
                } catch(e) {}
              }
            `
          }}
        />
        <Script
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="lazyOnload"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <DesignProvider>
          <FaviconLoader />
          <div id="google_translate_element" style={{ display: "none" }} />
          <NetworkStatus />
          <Header initialSearchItems={initialSearchItems} />
          <main className="flex-grow">
            <Breadcrumbs />
            {children}
          </main>
          <Footer settings={settings} />
          <FloatingButtons settings={settings} />
        </DesignProvider>
      </body>
    </html>
  );
}
