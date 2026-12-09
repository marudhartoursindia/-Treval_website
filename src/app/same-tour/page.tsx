import type { Metadata } from "next";
import { getTravelPackages, getDestinations } from "@/lib/api";
import { PackagesClient } from "@/components/package/PackagesClient";

export const revalidate = 0; // Dynamic rendering, no caching

export const metadata: Metadata = {
  title: "Same Day Tours",
  description: "Discover the best of India's iconic cities in a single day with private chauffeur-driven Jaipur, Delhi, Agra, and Taj Mahal same day tours.",
  alternates: {
    canonical: "/same-tour",
  },
  openGraph: {
    title: "Same Day Tours | Marudhar Tours India",
    description: "Discover the best of India's iconic cities in a day with customizable same day private tours.",
    url: "/same-tour",
  },
  twitter: {
    card: "summary_large_image",
    title: "Same Day Tours | Marudhar Tours India",
    description: "Customizable same day private tours across Jaipur, Delhi, Agra, and Rajasthan.",
  },
};

export default async function SameTourPage() {
  const [packages, destinations] = await Promise.all([
    getTravelPackages(),
    getDestinations(),
  ]);

  // Filter packages to only show those belonging to "Same Day Tour" category
  const sameDayPackages = packages.filter((pkg) => {
    const cats = Array.isArray(pkg.categories_names) ? pkg.categories_names : [];
    return cats.includes("Same Day Tour");
  });

  return (
    <div className="py-16 px-6 max-w-[1600px] mx-auto w-full">
      {/* Header section */}
      <div className="max-w-3xl mb-16 space-y-4">
        <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
          Explore India in a Day
        </span>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold tracking-wide">
          Same Day Tours
        </h1>
        <p className="text-base text-foreground/75 font-light leading-relaxed">
          Discover the best of India&apos;s iconic cities with our dynamically managed same day tours. Each destination offers a unique blend of history, culture, and unforgettable experiences.
        </p>
      </div>

      {/* Main Client Grid Layout */}
      <PackagesClient
        initialPackages={sameDayPackages}
        destinations={destinations}
        hideSidebarAndHeader={true}
        showCompactSearch={true}
      />
    </div>
  );
}
