import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Hotel, Car, Award, Sparkles, Map } from "lucide-react";
import { InquiryForm } from "@/components/package/InquiryForm";
import { Accordion } from "@/components/ui/Accordion";
import { getBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Taj Mahal with Spiritual Varanasi Tour - 6 Days Itinerary",
  description: "Explore the eternal monument of love, the Taj Mahal in Agra, and fly to the ancient, spiritual city of Varanasi on the Ganges.",
  alternates: {
    canonical: "/taj-varanasi",
  },
  openGraph: {
    title: "Taj Mahal with Spiritual Varanasi Tour - 6 Days | Marudhar Tours India",
    description: "Explore the Taj Mahal in Agra and experience the sacred Ganga Aarti in Varanasi with private luxury transfers.",
    url: "/taj-varanasi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taj Mahal with Spiritual Varanasi Tour - 6 Days | Marudhar Tours India",
    description: "Private 6-day tour covering Delhi, Taj Mahal Agra, and spiritual Varanasi.",
  },
};

export default function TajVaranasiPage() {
  const itineraryItems = [
    {
      title: "Day 1: Delhi Arrival & Transit to Agra",
      content: (
        <p>Arrive at Delhi International Airport. Meet our representative and take a private luxury SUV to Agra via Yamuna Expressway. Check into your hotel.</p>
      )
    },
    {
      title: "Day 2: Taj Mahal Sunrise & Agra Fort Heritage",
      content: (
        <p>Witness the Taj Mahal at sunrise. Return for breakfast. In the afternoon, visit the UNESCO World Heritage site Agra Fort and the tomb of Itmad-ud-Daulah (Baby Taj).</p>
      )
    },
    {
      title: "Day 3: Agra to Delhi Transit & Fly to Varanasi",
      content: (
        <p>Drive back to Delhi Airport for a short domestic flight to Varanasi—one of the oldest continuously inhabited cities in the world. Transfer to your luxury hotel.</p>
      )
    },
    {
      title: "Day 4: Ancient Varanasi Temples & Evening Ganga Aarti",
      content: (
        <p>Explore the Kashi Vishwanath temple corridor. Stroll through the ancient alleys of Varanasi. At sunset, experience the grand, musical Ganga Aarti ceremony at Dashashwamedh Ghat from a private boat.</p>
      )
    },
    {
      title: "Day 5: Sunrise Boat Ride & Buddhist Sarnath Excursion",
      content: (
        <p>Take an early morning boat ride on the Ganges to witness pilgrims bathing and ceremonies at sunrise. Later, take an excursion to Sarnath, where Lord Buddha gave his first sermon.</p>
      )
    },
    {
      title: "Day 6: Departure from Varanasi",
      content: (
        <p>Enjoy a final leisurely breakfast at the hotel before transferring to Varanasi Airport for your flight back to Delhi or onward connection.</p>
      )
    }
  ];

  const faqItems = [
    {
      title: "How do we travel from Agra to Varanasi?",
      content: "We arrange a private luxury vehicle transfer back to Delhi Airport and a short domestic flight to Varanasi to ensure maximum comfort and speed."
    },
    {
      title: "What is the best time to experience Ganga Aarti?",
      content: "The sunset Ganga Aarti is held every evening. We book a private boat for you so you can watch the entire ceremony comfortably from the river."
    }
  ];

  const highlights = [
    "Sunrise guided tour of the Taj Mahal in Agra with local expert",
    "Private boat access to the evening Ganga Aarti ceremony in Varanasi",
    "Early morning sunrise boat cruise along the historic Varanasi Ghats",
    "Excursion to the sacred Buddhist site of Sarnath",
    "Domestic flight connections and ground transfers in SUV included"
  ];

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Taj with Varanasi Tour", path: "/taj-varanasi" },
  ]);
  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "Trip",
    name: "Taj Mahal with Spiritual Varanasi Tour - 6 Days",
    description: "Private 6-day cultural tour of Delhi, Taj Mahal Agra, and spiritual Varanasi.",
    url: `${SITE_URL}/taj-varanasi`,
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
          <div className="w-full h-full opacity-45 bg-[url('https://images.unsplash.com/photo-1561361058-c24cecae35ca?q=80&w=1200')] bg-cover bg-center" />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto text-center space-y-6 pt-10">
          <span className="text-[10px] md:text-xs tracking-[0.6em] uppercase text-accent font-semibold block">
            Spiritual & Heritage India
          </span>
          <h1 className="font-playfair text-3xl md:text-6xl font-bold !text-accent tracking-wide leading-tight">
            Taj with Varanasi <br className="hidden md:inline" />
            <span className="text-white italic font-normal">Agra & Varanasi</span>
          </h1>
          <p className="text-sm md:text-base text-white/85 max-w-2xl mx-auto font-light leading-relaxed">
            Marvel at the Taj Mahal and experience the spiritual essence of India along the sacred banks of the River Ganges.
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
                Spiritual India Loop
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                Journey Overview
              </h2>
              <p className="text-sm text-foreground/85 leading-relaxed font-light">
                This tour connects two of India's most iconic destinations: **Agra**, the heart of the Mughal Empire and home to the Taj Mahal, and **Varanasi**, the spiritual capital of India and one of the world's oldest cities.
              </p>
              <p className="text-sm text-foreground/85 leading-relaxed font-light">
                Witness historical monuments, ancient ritual ceremonies, and experience the cultural depth that defines northern India on this 6-day private guided tour.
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
              <InquiryForm packageName="Taj with Varanasi (Agra & Varanasi)" />
            </div>
          </div>

        </div>
      </div>
    </div>
    </>
  );
}
