import type { Metadata } from "next";
import { getDestinations, getTravelPackages } from "@/lib/api";
import { DestinationsClient } from "@/components/destination/DestinationsClient";

export const revalidate = 0; // Dynamic rendering, no caching

export const metadata: Metadata = {
  title: "Rajasthan & India Travel Destinations",
  description: "Explore our curated collection of iconic travel destinations across Rajasthan and India — Jaipur, Jodhpur, Udaipur, Jaisalmer, Agra, Varanasi, and more.",
  alternates: {
    canonical: "/destinations",
  },
  openGraph: {
    title: "Rajasthan & India Travel Destinations | Marudhar Tours India",
    description: "Explore our curated list of breathtaking travel destinations across Rajasthan and India.",
    url: "/destinations",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajasthan & India Travel Destinations | Marudhar Tours India",
    description: "Explore Jaipur, Jodhpur, Udaipur, Jaisalmer, Agra, Varanasi, and more with Marudhar Tours India.",
  },
};

export default async function DestinationsPage() {
  const [destinations, packages] = await Promise.all([
    getDestinations(),
    getTravelPackages(),
  ]);

  return (
    <div className="py-16 px-6 max-w-[1600px] mx-auto w-full">
      <div className="max-w-3xl mb-10 space-y-4">
        <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
          Curated Regions
        </span>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold tracking-wide">
          Breathtaking Destinations
        </h1>
        <p className="text-base text-foreground/75 font-light leading-relaxed">
          Embark on unforgettable, handpicked adventures in the world&apos;s most spectacular places. Search any location or select a destination below to open its dedicated guide.
        </p>
      </div>

      <DestinationsClient destinations={destinations} packages={packages} />
    </div>
  );
}
