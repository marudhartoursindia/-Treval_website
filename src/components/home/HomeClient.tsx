"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Compass, ShieldCheck, Map, Users, Star, ArrowRight, Award, Trophy, 
  Milestone, Sliders, Receipt, Headphones, Building2, Calendar, 
  ClipboardList, CreditCard, HeartHandshake, PhoneCall, ChevronLeft, ChevronRight, MessageSquare 
} from "lucide-react";
import { TravelPackage, Destination, Testimonial, FAQ, Blog, SiteSettings } from "@/lib/api";
import { PackageCard } from "@/components/package/PackageCard";
import { DestinationCard } from "@/components/destination/DestinationCard";
import { HeroSlideshow } from "@/components/layout/HeroSlideshow";
import { TestimonialsSlider } from "@/components/layout/TestimonialsSlider";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";

interface HomeClientProps {
  packages: TravelPackage[];
  destinations: Destination[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  blogs: Blog[];
  settings?: SiteSettings;
}

export function HomeClient({ packages, destinations, testimonials, faqs, blogs, settings }: HomeClientProps) {
  const howItWorksRef = React.useRef<HTMLDivElement>(null);

  const scrollHowItWorks = (direction: "left" | "right") => {
    if (howItWorksRef.current) {
      const container = howItWorksRef.current;
      const scrollAmount = container.clientWidth * 0.8;
      if (direction === "left") {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  // Accordion format for FAQs
  const faqItems = faqs.slice(0, 6).map((f) => ({
    title: f.title.rendered,
    content: f.meta.answer,
  }));

  return (
    <div className="flex flex-col bg-stone-50 text-foreground font-modern">
      
      {/* First Viewport Fold: Hero + Category Icons Strip (fills remaining 100svh below sticky header) */}
      <div className="min-h-[calc(100svh-104px)] sm:min-h-[calc(100svh-112px)] md:min-h-[calc(100svh-116px)] flex flex-col justify-between">
        {/* 1. Modern Hero Swiper Backdrop Section */}
        <section className="relative flex-1 flex items-center justify-center bg-stone-100 py-8 sm:py-10 md:py-12 px-4 sm:px-6">
          {/* Dynamic backdrop slider/visual overlay - light/warm gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/50 via-[#FAF9F6]/20 to-transparent z-10 pointer-events-none" />
          <HeroSlideshow />

          <div className="relative z-20 max-w-3xl w-full text-left space-y-4 sm:space-y-6 p-6 sm:p-10 md:p-12 bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl shadow-[0_14px_40px_rgba(11,31,59,0.14)] mx-auto">
            <div className="inline-block bg-accent text-white text-[10px] sm:text-xs uppercase tracking-[0.2em] px-4 sm:px-5 py-1.5 sm:py-2 font-extrabold rounded-full shadow-sm">
              Royal Indian Heritage
            </div>
            <h1 className="font-modern-serif text-3xl sm:text-5xl md:text-[52px] font-extrabold text-stone-900 leading-[1.12] tracking-tight">
              {settings?.hero_title ? (
                settings.hero_title
              ) : (
                <>
                  Discover Royal <br />
                  Rajasthan & India
                </>
              )}
            </h1>
            <p className="text-xs sm:text-base text-stone-800 font-medium leading-relaxed max-w-2xl">
              {settings?.hero_subtitle || "Experience bespoke luxury tours, Thar desert camel safaris, and custom itineraries curated by Marudhar Tours India. Tailored entirely to your choices."}
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <Link href="/packages">
                <button className="bg-[#0B1F3B] hover:bg-[#163660] text-white font-extrabold py-3 px-6 sm:py-3.5 sm:px-8 rounded-full shadow-sm transition-colors text-xs uppercase tracking-wider cursor-pointer">
                  Explore Now
                </button>
              </Link>
              <Link href="/custom-package">
                <button className="bg-white/90 hover:bg-white border border-stone-300 hover:border-[#0B1F3B] text-[#0B1F3B] font-bold py-3 px-5 sm:py-3.5 sm:px-7 rounded-full transition-colors text-xs uppercase tracking-wider cursor-pointer">
                  Customise Tour
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Floating Category Icons Grid (anchored at bottom of first screen) */}
        <section className="w-full bg-stone-50 border-t border-stone-200/70 py-4 sm:py-6 md:py-7 px-4 sm:px-6 shrink-0">
          <div className="max-w-5xl mx-auto grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-6 justify-center">
            {[
              { label: "City Tour", icon: Compass, href: "/packages" },
              { label: "Adventure", icon: Milestone, href: "/packages" },
              { label: "Heritage", icon: Award, href: "/packages" },
              { label: "Best Seller", icon: Trophy, href: "/packages" },
              { label: "Customised", icon: Sliders, href: "/custom-package" },
              { label: "Day Tours", icon: Calendar, href: "/same-tour" }
            ].map((cat, idx) => (
              <Link key={idx} href={cat.href} className="flex flex-col items-center text-center space-y-1.5 sm:space-y-2 group cursor-pointer">
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-stone-200 bg-white flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <cat.icon size={20} className="sm:w-[22px] sm:h-[22px] transition-transform group-hover:scale-110" />
                </div>
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-stone-700 uppercase">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* 2. Popular Destinations (Kesari Style Circular Grid) */}
      <section className="py-12 md:py-16 px-6 max-w-[1400px] mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold block">
            explore magical landmarks
          </span>
          <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold text-stone-800">
            Popular Destinations
          </h2>
          <div className="w-12 h-1 bg-accent mx-auto rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 pt-4 justify-center">
          {destinations.map((dest) => {
            const destTitle = typeof dest?.title === "string" ? dest.title : dest?.title?.rendered || "Destination";
            return (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="flex flex-col items-center group cursor-pointer space-y-3"
              >
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white group-hover:border-accent shadow-md transition-all duration-300">
                  <Image
                    src={dest.featured_media_url || "https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=600"}
                    alt={destTitle}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs font-bold text-primary tracking-wide text-center uppercase group-hover:text-accent transition-colors">
                  {destTitle}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Redesigned Why Choose Us Section */}
      <section className="relative bg-[#FAF9F6] text-stone-800 py-20 px-6 overflow-hidden border-y border-stone-200">
        {/* Palace landscape background image with soft fade */}
        <div className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none select-none z-0">
          <Image
            src="https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1600"
            alt="Amber Fort Palace Jaipur background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-transparent to-[#FAF9F6]" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-4 border-orange-500 p-1 bg-white shadow-xl">
            <div className="relative w-full h-full overflow-hidden rounded-xl">
              <Image
                src="https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=1200"
                alt="Marudhar Desert Experience"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute top-5 left-5 bg-orange-500 text-white text-[10px] uppercase tracking-widest px-4 py-2 font-bold shadow-md rounded flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              Est. 2012
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-orange-600 font-bold block">
                  the marudhar advantage
                </span>
              </div>
              <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold !text-stone-900 leading-tight">
                {settings?.about_title || "Why Choose Marudhar Tours India?"}
              </h2>
              <p className="text-sm md:text-base text-stone-700 font-medium leading-relaxed max-w-2xl">
                {settings?.about_text || (
                  <>
                    We design <strong className="font-semibold text-orange-600">custom tours tailored to your needs</strong>, providing <strong className="font-semibold text-stone-900">private tour guides</strong>, <strong className="font-semibold text-stone-900">fully vetted luxury transport cabs</strong>, and <strong className="font-semibold text-orange-600">24/7 dedicated assistance</strong>.
                  </>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {[
                { title: "Local Travel Experts", desc: "No middle-agents; you deal directly with local travel planner specialists.", icon: Map },
                { title: "Personalised Itineraries", desc: "Customized according to your budget and travel pace.", icon: Sliders },
                { title: "Clear Transparency", desc: "No hidden charges, honest quotes, and secure payment systems.", icon: Receipt },
                { title: "24/7 Support", desc: "Always available via direct call or WhatsApp messenger.", icon: Headphones }
              ].map((val, idx) => (
                <div 
                  key={idx} 
                  className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/80 shadow-sm hover:shadow-md hover:border-orange-500/25 transition-all duration-300 transform hover:-translate-y-1 group"
                >
                  <div className="w-10 h-10 shrink-0 bg-orange-500/10 rounded-full border border-orange-500/20 flex items-center justify-center text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <val.icon size={18} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-modern-serif text-xs font-bold !text-stone-900 uppercase tracking-wider group-hover:!text-orange-600 transition-colors">
                      {val.title}
                    </h4>
                    <p className="text-[11px] text-stone-600 leading-relaxed font-semibold">
                      {val.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Best Selling Packages Section */}
      <section className="py-16 px-6 max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6 border-b border-stone-200 pb-5">
          <div className="space-y-2">
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold block">
              handpicked vacation plans
            </span>
            <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold text-stone-800">
              Best Selling Packages
            </h2>
          </div>
          <div>
            <Link href="/packages">
              <Button className="bg-primary hover:bg-primary-light text-white rounded-full px-6 text-xs uppercase tracking-wider">
                Explore More packages
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.slice(0, 3).map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* 4.5 How It Works Section */}
      <section className="py-20 px-6 bg-white border-y border-stone-200">
        <div className="max-w-[1400px] mx-auto w-full">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] tracking-[0.4em] uppercase text-orange-500 font-bold block">
              Seamless Bespoke Planning
            </span>
            <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold !text-stone-800 tracking-wide">
              How It Works
            </h2>
            <div className="w-12 h-1 bg-orange-500 mx-auto rounded-full mt-3" />
          </div>

          <div 
            ref={howItWorksRef}
            className="flex overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-5 gap-6 pb-4 md:pb-0"
          >
            {[
              {
                step: "01",
                title: "Tell Us Your Style",
                desc: "Share your dates, interests, and budget through a quick enquiry — takes under two minutes.",
                icon: ClipboardList,
              },
              {
                step: "02",
                title: "Custom Itinerary",
                desc: "Our team builds a day-by-day plan suited to your pace, group size, and interests, usually within 24 hours.",
                icon: Map,
              },
              {
                step: "03",
                title: "Refine It Together",
                desc: "Swap a stop, add an experience, adjust the budget — we revise until it's right.",
                icon: Sliders,
              },
              {
                step: "04",
                title: "Confirm & Book",
                desc: "Once you're happy, confirm with a simple booking process and transparent payment terms.",
                icon: CreditCard,
              },
              {
                step: "05",
                title: "Travel Supported",
                desc: "From airport pickup to the final drop-off, your dedicated contact is available throughout the trip.",
                icon: HeartHandshake,
              },
            ].map((val, idx) => (
              <div
                key={idx}
                className="bg-white border border-stone-200/80 p-6 rounded-2xl flex flex-col items-center text-center space-y-5 group hover:-translate-y-2 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300 relative overflow-hidden min-w-[260px] md:min-w-0 snap-center"
              >
                <div className="absolute top-0 right-0 w-14 h-14 bg-orange-500/5 rounded-bl-full flex items-start justify-end p-3">
                  <span className="font-modern text-[11px] font-bold text-orange-500">{val.step}</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-inner">
                  <val.icon size={22} />
                </div>
                <h3 className="font-modern-serif text-sm font-bold !text-stone-800 uppercase tracking-wide">
                  {val.title}
                </h3>
                <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Left/Right buttons for mobile layout */}
          <div className="flex md:hidden justify-center gap-4 mt-6">
            <button
              onClick={() => scrollHowItWorks("left")}
              className="w-10 h-10 rounded-full border border-stone-300 bg-white flex items-center justify-center text-stone-600 active:bg-stone-100 shadow-sm transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scrollHowItWorks("right")}
              className="w-10 h-10 rounded-full border border-stone-300 bg-white flex items-center justify-center text-stone-600 active:bg-stone-100 shadow-sm transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Modern Testimonial/Slider Quote Section */}
      <section className="bg-stone-100 py-16 px-6 border-y border-stone-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold block">
            hear from our guests
          </span>
          <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold text-stone-800">
            What Our Travelers Say
          </h2>
          <div className="w-10 h-1 bg-accent mx-auto rounded-full mt-2" />
          <TestimonialsSlider testimonials={testimonials} />
        </div>
      </section>

      {/* 6. Accordion Styled FAQ section */}
      {faqItems.length > 0 && (
        <section className="py-16 px-6 max-w-4xl mx-auto w-full">
          <div className="text-center mb-10 space-y-2">
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold block">
              have questions?
            </span>
            <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold text-stone-800">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion items={faqItems} />
        </section>
      )}
    </div>
  );
}
