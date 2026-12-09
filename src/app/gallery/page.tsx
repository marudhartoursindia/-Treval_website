import type { Metadata } from "next";
import { getGalleryItems } from "@/lib/api";
import GalleryClient from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Media Gallery",
  description: "Explore breathtaking moments, destinations, luxury transport fleets, and tour highlights from our journeys across Rajasthan and India.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Media Gallery | Marudhar Tours India",
    description: "Explore breathtaking moments, destinations, luxury transport fleets, and tour highlights across Rajasthan and India.",
    url: "/gallery",
  },
  twitter: {
    card: "summary_large_image",
    title: "Media Gallery | Marudhar Tours India",
    description: "Explore destinations, luxury transport fleets, and tour highlights across India.",
  },
};

export const revalidate = 0; // Fresh fetches

export default async function GalleryPage() {
  const galleryItems = await getGalleryItems();

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6]">
      {/* Premium Hero Banner */}
      <section className="bg-stone-50 border-b border-stone-200/60 py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
            Visual Journeys
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold tracking-wide text-stone-900">
            Our Travel Gallery
          </h1>
          <p className="text-xs md:text-sm text-stone-500 font-light leading-relaxed max-w-2xl mx-auto uppercase tracking-wider">
            Explore premium destinations, transport fleets, and cultural highlights captured on our excursions.
          </p>
        </div>
      </section>

      {/* Interactive Gallery Component */}
      <section className="flex-grow">
        <GalleryClient initialItems={galleryItems} />
      </section>
    </div>
  );
}
