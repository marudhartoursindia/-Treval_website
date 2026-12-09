import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Hotel, Car, Award, Sparkles, Map } from "lucide-react";
import { InquiryForm } from "@/components/package/InquiryForm";
import { Accordion } from "@/components/ui/Accordion";
import { getBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Golden Triangle Luxury Tour - 6 Days Itinerary",
  description: "Embark on a luxury custom tour covering Delhi, Agra, and Jaipur with private transfers and native guides.",
  alternates: {
    canonical: "/golden-triangle",
  },
  openGraph: {
    title: "Golden Triangle Luxury Tour - 6 Days Itinerary | Marudhar Tours India",
    description: "Embark on a luxury custom tour covering Delhi, Agra, and Jaipur with private transfers and native guides.",
    url: "/golden-triangle",
    images: [{ url: "/golden-triangle-banner.jpg", alt: "Golden Triangle Tour - Delhi, Agra and Jaipur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Golden Triangle Luxury Tour - 6 Days Itinerary | Marudhar Tours India",
    description: "Explore Delhi, Agra & Jaipur on a private 6-day luxury Golden Triangle tour.",
    images: ["/golden-triangle-banner.jpg"],
  },
};

export default function GoldenTrianglePage() {
  const itineraryItems = [
    {
      title: "Day 1: Arrival in Delhi - Welcome to India",
      content: (
        <p>Land at Indira Gandhi International Airport. Meet our representative for a VIP transfer to your luxury hotel. Spend the evening relaxing or enjoying a premium dining experience at the hotel.</p>
      )
    },
    {
      title: "Day 2: Old & New Delhi Heritage Exploration",
      content: (
        <p>Explore the dual histories of Delhi. Visit the imposing Red Fort and Jama Masjid in Old Delhi, followed by a rickshaw ride through Chandni Chowk. In the afternoon, explore New Delhi's Humayun's Tomb, Qutub Minar, and drive past India Gate and Rashtrapati Bhavan.</p>
      )
    },
    {
      title: "Day 3: Journey to Agra & Taj Mahal Sunset",
      content: (
        <p>Drive to Agra in a private luxury vehicle. Check into your boutique hotel. In the afternoon, explore the massive red sandstone Agra Fort. As the sun sets, witness the spectacular view of the Taj Mahal from Mehtab Bagh.</p>
      )
    },
    {
      title: "Day 4: Sunrise at Taj Mahal & Drive to Jaipur via Fatehpur Sikri",
      content: (
        <p>Witness the eternal monument of love, the Taj Mahal, at sunrise when the marble changes colors with the morning light. After breakfast, drive to Jaipur, visiting the ghost city of Fatehpur Sikri and the historic stepwell Chand Baori en route.</p>
      )
    },
    {
      title: "Day 5: Royal Heritage of the Pink City (Jaipur)",
      content: (
        <p>Enjoy a private guided tour of the Amber Fort with Jeep transfers. In the afternoon, visit the City Palace museum, the ancient observatory Jantar Mantar, and stop for photos at the iconic Hawa Mahal (Palace of Winds).</p>
      )
    },
    {
      title: "Day 6: Drive back to Delhi & International Departure",
      content: (
        <p>Drive back from Jaipur to Delhi in your private vehicle. Spend some time for last-minute shopping or relax at a lounge, before transferring to Delhi Airport for your international flight back home.</p>
      )
    }
  ];

  const faqItems = [
    {
      title: "What is the best season for this tour?",
      content: "The best time to travel is between October and March when the weather in North India is pleasant, perfect for heritage walks and sight-seeing."
    },
    {
      title: "Are there specific dress codes for temple visits?",
      content: "Yes, visitors should dress modestly (knees and shoulders covered) at active temples. Leather items such as belts, wallets, and bags must be left outside the main temple sanctuaries."
    }
  ];

  const galleryImages = [
    "/agra.jpg",
    "/delhi.jpg",
    "/jaipur_fort.jpg"
  ];

  const highlights = [
    "Private sunrise guided tour of the Taj Mahal in Agra",
    "Comprehensive historical excursions in Old & New Delhi",
    "Royal fort explorations & Jeep transfer in Jaipur",
    "Luxury air-conditioned private vehicle and expert drivers throughout"
  ];

  const inclusions = [
    "Luxury 5-star & heritage hotel accommodation on twin sharing",
    "Daily gourmet buffet breakfasts at all hotels",
    "Dedicated private air-conditioned SUV with professional chauffeur",
    "Expert English-speaking local guides at each city",
    "All applicable monument entrance tickets and camera fees",
    "Private Jeep ride to Amber Fort in Jaipur"
  ];

  const exclusions = [
    "International flight tickets and Indian tourist visa fees",
    "Lunch and dinner meals (unless specified)",
    "Personal expenses (laundry, telephone, tips, shopping)"
  ];

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Golden Triangle Tour", path: "/golden-triangle" },
  ]);
  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "Trip",
    name: "Golden Triangle Luxury Tour - 6 Days",
    description: "Private 6-day Golden Triangle tour covering Delhi, Agra (Taj Mahal), and Jaipur.",
    url: `${SITE_URL}/golden-triangle`,
    image: `${SITE_URL}/golden-triangle-banner.jpg`,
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
        <div className="absolute inset-0 z-0">
          <Image
            src="/golden-triangle-banner.jpg"
            alt="Golden Triangle landmarks including Hawa Mahal, Red Fort, and Taj Mahal"
            fill
            className="object-cover object-center opacity-50"
            priority
          />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto text-center space-y-6 pt-10">
          <span className="text-[10px] md:text-xs tracking-[0.6em] uppercase text-accent font-semibold block">
            Signature India Journeys
          </span>
          <h1 className="font-playfair text-3xl md:text-6xl font-bold !text-accent tracking-wide leading-tight">
            Golden Triangle <br className="hidden md:inline" />
            <span className="text-white italic font-normal"></span>
          </h1>
          <p className="text-sm md:text-base text-white/85 max-w-2xl mx-auto font-light leading-relaxed">
            The ultimate blend of India's royal palaces, Mughal grandeur, and cultural heritage. A bespoke 6-day luxury expedition.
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
                The Heritage Loop
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                Journey Overview
              </h2>
              <p className="text-sm text-foreground/85 leading-relaxed font-light">
                This signature route connects India's famous **Golden Triangle**—the historical power center of **Delhi**, the romantic Mughal capital of **Agra** (home to the Taj Mahal), and the royal pink city of **Jaipur**.
              </p>
              <p className="text-sm text-foreground/85 leading-relaxed font-light">
                Designed specifically for luxury travelers from the USA, UK, Europe, and Japan, this tour promises unmatched heritage access, premium 5-star lodging, dedicated private transport, and local expert guides who bring centuries of history to life.
              </p>
            </section>

            {/* Key Destinations Section */}
            <section className="space-y-6">
              <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
                Featured Places
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                Destinations Along the Route
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Delhi */}
                <div className="border border-[var(--border-color)] bg-[var(--card-bg)] group overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src="/delhi.jpg"
                      alt="Qutub Minar Monument, Delhi"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-[9px] uppercase tracking-widest px-3 py-1 font-semibold border border-accent/20">
                      Day 1 - 2
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-playfair text-lg font-bold text-foreground">Delhi: The Historic Capital</h3>
                    <p className="text-xs text-foreground/75 leading-relaxed font-light">
                      Explore the contrasts of Old Delhi's bustling bazaars and historic Red Fort with the elegant, tree-lined boulevards and monuments of New Delhi.
                    </p>
                  </div>
                </div>

                {/* Agra */}
                <div className="border border-[var(--border-color)] bg-[var(--card-bg)] group overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src="/agra.jpg"
                      alt="Taj Mahal Monument, Agra"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-[9px] uppercase tracking-widest px-3 py-1 font-semibold border border-accent/20">
                      Day 3 - 4
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-playfair text-lg font-bold text-foreground">Agra: Home of the Taj Mahal</h3>
                    <p className="text-xs text-foreground/75 leading-relaxed font-light">
                      Witness the Taj Mahal at sunrise, explore the grand walls of Agra Fort, and visit the abandoned Mughal imperial capital of Fatehpur Sikri.
                    </p>
                  </div>
                </div>

                {/* Jaipur */}
                <div className="border border-[var(--border-color)] bg-[var(--card-bg)] group overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src="/jaipur_fort.jpg"
                      alt="Amer Fort Castle, Jaipur"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-[9px] uppercase tracking-widest px-3 py-1 font-semibold border border-accent/20">
                      Day 5
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-playfair text-lg font-bold text-foreground">Jaipur: The Royal Pink City</h3>
                    <p className="text-xs text-foreground/75 leading-relaxed font-light">
                      Take a private Jeep ride to Amber Fort, photograph the lattice windows of Hawa Mahal, and explore the royal courtyards of the City Palace.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Highlights */}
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
                  Superb Accommodations
                </h3>
                <p className="text-xs text-foreground/80 leading-relaxed font-light">
                  Stay in top-rated luxury properties such as The Leela Palace Delhi, The Oberoi Amarvilas (Agra), and Taj Rambagh Palace (Jaipur).
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                  <Car size={18} className="text-accent mr-2" />
                  Luxury Transit
                </h3>
                <p className="text-xs text-foreground/80 leading-relaxed font-light">
                  Enjoy private, sanitized SUV transfers (Toyota Innova Crysta / luxury sedans) with professional, English-speaking chauffeurs dedicated to your safety and comfort.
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

          {/* Right Panel: Sticky Booking / Enquiry Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-[100px] space-y-6">
              {/* Book Now Button */}
              <a href="#booking-form" className="block w-full">
                <span className="w-full text-center block bg-accent hover:bg-accent-hover text-white font-semibold py-4 uppercase tracking-widest text-xs shadow-md transition-colors cursor-pointer">
                  Book This Journey Now
                </span>
              </a>

              {/* Inquiry Form component */}
              <InquiryForm packageName="Golden Triangle Tour" />
            </div>
          </div>

        </div>
      </div>
    </div>
    </>
  );
}
