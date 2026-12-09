import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rajasthan & India Travel Guide",
  description:
    "Complete Rajasthan and India travel guide by Marudhar Tours India: best seasons to visit, packing tips, cultural etiquette, routes, and downloadable PDF.",
  alternates: {
    canonical: "/travel-guide",
  },
  openGraph: {
    title: "Rajasthan & India Travel Guide | Marudhar Tours India",
    description:
      "Essential Rajasthan and India travel tips, seasonal calendar, cultural etiquette, and free downloadable travel guide PDF.",
    url: "/travel-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajasthan & India Travel Guide | Marudhar Tours India",
    description:
      "Essential Rajasthan and India travel tips, seasonal calendar, cultural etiquette, and free downloadable travel guide PDF.",
  },
};

export default function TravelGuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
