import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Hotel, Car, Award, Sparkles, Map } from "lucide-react";
import { InquiryForm } from "@/components/package/InquiryForm";
import { Accordion } from "@/components/ui/Accordion";
import { getBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Taj with Khajuraho & Varanasi Tour - 8 Days Itinerary",
  description: "A complete custom tour covering the Taj Mahal in Agra, the erotic temples of Khajuraho, and the spiritual city of Varanasi.",
  alternates: {
    canonical: "/taj-khajuraho-varanasi",
  },
  openGraph: {
    title: "Taj with Khajuraho & Varanasi Tour - 8 Days | Marudhar Tours India",
    description: "A complete private custom tour covering Taj Mahal Agra, UNESCO Khajuraho Temples, Orchha, and Varanasi.",
    url: "/taj-khajuraho-varanasi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taj with Khajuraho & Varanasi Tour - 8 Days | Marudhar Tours India",
    description: "Private 8-day cultural journey across Agra, Khajuraho, and Varanasi.",
  },
};

export default function TajKhajurahoVaranasiPage() {
  const itineraryItems = [
    {
      title: "Day 1: Delhi Arrival & Transit to Agra",
      content: (
        <p>Arrive in Delhi. Your private luxury chauffeur-driven SUV transfers you to Agra. Rest and enjoy your premium heritage stay in the city of the Taj.</p>
      )
    },
    {
      title: "Day 2: Taj Mahal Sunrise & Agra Fort Tour",
      content: (
        <p>Witness the stunning Taj Mahal at sunrise. In the afternoon, visit the monumental Agra Fort and the exquisite tomb of Itmad-ud-Daulah.</p>
      )
    },
    {
      title: "Day 3: Agra to Jhansi (Train), Orchha Palace visit, & Drive to Khajuraho",
      content: (
        <p>Board the premium Gatimaan Express train to Jhansi. Upon arrival, drive to the historic riverside town of Orchha to explore its palaces. Continue driving to Khajuraho.</p>
      )
    },
    {
      title: "Day 4: Explore UNESCO Khajuraho Temples",
      content: (
        <p>Spend the day exploring the world-famous Western and Eastern groups of temples in Khajuraho, known for their unique Nagara-style architecture and intricate erotic carvings.</p>
      )
    },
    {
      title: "Day 5: Transit from Khajuraho to Varanasi",
      content: (
        <p>Travel to Varanasi—one of the world's oldest spiritual centers. Check into your luxury hotel. Spend the evening resting or exploring nearby local bazaars.</p>
      )
    },
    {
      title: "Day 6: Varanasi Heritage Walk & Evening Ganga Aarti",
      content: (
        <p>Explore the sacred temples and old alleyways of Varanasi. At sunset, board a private boat on the Ganges to witness the mystical and grand Ganga Aarti ceremony.</p>
      )
    },
    {
      title: "Day 7: Sunrise Boat Cruise & Sarnath Excursion",
      content: (
        <p>Witness the rituals and sunrise over the Ganges during a morning boat ride. Later, visit Sarnath, the cradle of Buddhism where Lord Buddha delivered his first sermon.</p>
      )
    },
    {
      title: "Day 8: Departure from Varanasi",
      content: (
        <p>Enjoy breakfast at the hotel, then take a private transfer to Varanasi Airport for your return flight or onward destination connection.</p>
      )
    }
  ];

  const faqItems = [
    {
      title: "What are the Khajuraho temples famous for?",
      content: "The temples are a UNESCO World Heritage site famous for their stunning architectural symmetry and detailed stone carvings depicting various aspects of life, spirituality, and sexuality."
    },
    {
      title: "How do we travel from Agra to Khajuraho?",
      content: "We take the Gatimaan Express train from Agra to Jhansi (highly comfortable and fast), visit the historical town of Orchha en route, and then take a private SUV to Khajuraho."
    }
  ];

  const highlights = [
    "Sunrise tour of the Taj Mahal with professional local guide",
    "Gatimaan Express premium train journey & Orchha sightseeing",
    "Comprehensive guided tours of the UNESCO Khajuraho Temples",
    "Private boat access to Varanasi's sunset Ganga Aarti ceremony",
    "Morning boat ride on the Ganges & excursion to sacred Sarnath"
  ];

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Taj, Khajuraho & Varanasi Tour", path: "/taj-khajuraho-varanasi" },
  ]);
  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "Trip",
    name: "Taj with Khajuraho & Varanasi Tour - 8 Days",
    description: "Private 8-day tour covering Taj Mahal Agra, Orchha, UNESCO Khajuraho temples, and Varanasi.",
    url: `${SITE_URL}/taj-khajuraho-varanasi`,
    provider: { "@type": "TravelAgency", name: "Marudhar Tours India", url: SITE_URL },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="flex flex-col">
      {/* Hero Banner Section */}
      <section className="relative min-h-[50vh] md:min-h-[75vh] flex items-center justify-center bg-stone-950 py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-black/40 z-10" />
        <div className="absolute inset-0 z-0 bg-stone-900">
          <div className="w-full h-full opacity-45 bg-[url('https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200')] bg-cover bg-center" />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto text-center space-y-6 pt-10">
          <span className="text-[10px] md:text-xs tracking-[0.6em] uppercase text-accent font-semibold block">
            Art, Heritage & Spirituality
          </span>
          <h1 className="font-playfair text-3xl md:text-6xl font-bold !text-accent tracking-wide leading-tight">
            Taj, Khajuraho & Varanasi <br className="hidden md:inline" />
            <span className="text-white italic font-normal">Agra, Khajuraho & Varanasi</span>
          </h1>
          <p className="text-sm md:text-base text-white/85 max-w-2xl mx-auto font-light leading-relaxed">
            Combine the grand monument of love, the architectural wonders of Khajuraho, and the spiritual vibes of Varanasi.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="py-16 px-6 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Panel: Content details */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Overview */}
            <section className="space-y-4">
              <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
                Art & Heritage Loop
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                Journey Overview
              </h2>
              <p className="text-sm text-foreground/85 leading-relaxed font-light">
                This extraordinary tour brings together three distinct facets of Northern India: the Mughal elegance of **Agra**, the stunning architectural and artistic heritage of the temples at **Khajuraho**, and the mystical ancient ritual traditions of **Varanasi**.
              </p>
              <p className="text-sm text-foreground/85 leading-relaxed font-light">
                Designed for art lovers, historians, and spiritual travelers, this 8-day private custom tour guarantees native expert guides and luxury amenities throughout.
              </p>
            </section>

            {/* highlights */}
            <section className="space-y-4">
              <h2 className="font-playfair text-2xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                Expedition Highlights
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start text-xs text-foreground/90 font-light">
                    <span className="text-accent mr-2 font-bold shrink-0">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Day Wise Itinerary */}
            <section className="space-y-4">
              <h2 className="font-playfair text-2xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                Day-by-Day Itinerary
              </h2>
              <Accordion items={itineraryItems} allowMultiple />
            </section>

            {/* Hotels & Transit */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                  <Hotel size={18} className="text-accent mr-2" />
                  Premium Stays
                </h3>
                <p className="text-xs text-foreground/80 leading-relaxed font-light">
                  Stay in premium 5-star heritage hotels, boutique desert camps, and wildlife lodges handpicked for safety and royal hospitality.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                  <Car size={18} className="text-accent mr-2" />
                  SUV Ground Transfers
                </h3>
                <p className="text-xs text-foreground/80 leading-relaxed font-light">
                  Enjoy private ground travel in a dedicated, sanitised SUV with an experienced English-speaking tourist driver.
                </p>
              </div>
            </section>

            {/* FAQs */}
            <section className="space-y-4">
              <h2 className="font-playfair text-2xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                Frequently Asked Questions
              </h2>
              <Accordion items={faqItems} />
            </section>

          </div>

          {/* Right Panel: Sticky Booking Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-[100px] space-y-6">
              {/* Book Now Button */}
              <a href="#booking-form" className="block w-full">
                <span className="w-full text-center block bg-accent hover:bg-accent-hover text-white font-semibold py-4 uppercase tracking-widest text-xs shadow-md transition-colors cursor-pointer">
                  Book This Journey Now
                </span>
              </a>

              {/* Inquiry Form */}
              <InquiryForm packageName="Taj with Khajuraho & Varanasi Tour" />
            </div>
          </div>

        </div>
      </div>
    </div>
    </>
  );
}
