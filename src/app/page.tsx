import type { Metadata } from "next";
import {
  getTravelPackages,
  getDestinations,
  getTestimonials,
  getFAQs,
  getBlogs,
  getSiteSettings,
} from "@/lib/api";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Rajasthan Tour Packages & Desert Safari | Marudhar Tours India",
  },
  description: "Explore Rajasthan with Marudhar Tours India. Custom tour packages, desert safaris, heritage tours, hotel booking & cab rental. Plan your trip today.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Discover the Real Rajasthan | Marudhar Tours India",
    description: "Forts, deserts, lakes, and living heritage — explore Rajasthan with a local travel partner who knows it best. Get a custom itinerary today.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajasthan Tour Packages & Desert Safari | Marudhar Tours India",
    description: "Explore Rajasthan with Marudhar Tours India. Custom tour packages, desert safaris, heritage tours, hotel booking & cab rental.",
  },
};

export const revalidate = 0; // Dynamic rendering, no caching

export default async function HomePage() {
  const [packages, destinations, testimonials, faqs, blogs, settings] = await Promise.all([
    getTravelPackages(),
    getDestinations(),
    getTestimonials(),
    getFAQs(),
    getBlogs(),
    getSiteSettings(),
  ]);

  return (
    <HomeClient
      packages={packages}
      destinations={destinations}
      testimonials={testimonials}
      faqs={faqs}
      blogs={blogs}
      settings={settings}
    />
  );
}
