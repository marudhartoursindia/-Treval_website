import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Globe, CheckCircle2, ShieldCheck, Award, HeartHandshake, Compass, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - Trusted Rajasthan Tour Operator Since 2012",
  description: "For over 13 years, Marudhar Tours India has been helping travelers discover the timeless beauty, royal heritage, and vibrant culture of Rajasthan and India.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Marudhar Tours India - Trusted Rajasthan Tour Operator Since 2012",
    description: "Discover our 13+ years of heritage hospitality, private tours across Rajasthan & India, and Japanese Aruco guidebook feature.",
    url: "/about",
    images: [{ url: "/about1.jpeg", alt: "Aruco India Travel Guidebook Cover featuring Marudhar Tours India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Marudhar Tours India - Trusted Rajasthan Tour Operator Since 2012",
    description: "Discover our 13+ years of heritage hospitality and private tours across Rajasthan & India.",
    images: ["/about1.jpeg"],
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-stone-900 font-sans">
      
      {/* Top Media / Book Cover Images Hero Banner with Clean White Background */}
      <section className="bg-white py-12 px-6 border-b border-stone-200 text-stone-900 relative">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 relative z-10">
          
          {/* Image 1: Guidebook Cover */}
          <div className="relative w-64 md:w-72 aspect-[3/4] shadow-xl rounded-2xl overflow-hidden border border-stone-200 group bg-stone-50">
            <Image
              src="/about1.jpeg"
              alt="Aruco India Travel Guidebook Cover featuring Marudhar Tours India"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority
            />
          </div>

          {/* Image 2: Guidebook Feature / Founder Photo */}
          <div className="relative w-64 md:w-72 aspect-[3/4] shadow-xl rounded-2xl overflow-hidden border border-stone-200 group bg-stone-50">
            <Image
              src="/about2.png"
              alt="Marudhar Tours India featured in Japanese Travel Guidebook Aruco"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority
            />
          </div>
        </div>

        <div className="max-w-2xl mx-auto text-center mt-6 space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#C59B27]/10 border border-[#C59B27]/30 text-[#ab851a] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" /> Featured in International Guidebooks
          </div>
          <p className="text-xs md:text-sm text-stone-600 font-medium tracking-wide">
            Recognized Worldwide for Authentic Hospitality & Exceptional Travel Experiences
          </p>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 space-y-16">
        
        {/* Section 1: Main Header & Intro */}
        <section className="space-y-6 text-center md:text-left border-b border-stone-200 pb-12">
          <div className="inline-block bg-[#C59B27]/10 text-[#ab851a] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-[#C59B27]/30">
            Trusted Rajasthan Tour Operator Since 2012
          </div>
          <h1 className="font-playfair text-3xl md:text-5xl font-bold tracking-tight text-[#0B1F3B]">
            About Marudhar Tours India
          </h1>
          <p className="text-base md:text-lg text-stone-800 leading-relaxed font-normal">
            For over <strong className="font-bold text-[#C59B27]">13 years</strong>, Marudhar Tours India has been helping travelers from around the world discover the timeless beauty, royal heritage, and vibrant culture of Rajasthan and India.
          </p>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            Founded in <strong className="font-semibold text-[#0B1F3B]">2012</strong> and based in the historic city of <strong className="font-semibold text-[#0B1F3B]">Jaipur</strong>, we are a professional Destination Management Company (DMC) specializing in tailor-made Rajasthan holidays, luxury India tours, Golden Triangle tours, heritage experiences, wildlife safaris, spiritual journeys, and private chauffeur-driven vacations.
          </p>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            We believe that every journey should be unique. That's why every itinerary we create is carefully designed around your interests, travel style, pace, and budget—ensuring a seamless and unforgettable experience from arrival to departure.
          </p>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            Whether you're dreaming of watching the sunset over the golden dunes of Jaisalmer, exploring the majestic forts of Jaipur, cruising the tranquil lakes of Udaipur, spotting Bengal tigers in Ranthambore, or experiencing the colorful festivals and traditions of Rajasthan, Marudhar Tours India transforms your travel dreams into lifelong memories.
          </p>
        </section>

        {/* Section 2: Our Story */}
        <section className="space-y-6 border-b border-stone-200 pb-12">
          <h2 className="font-playfair text-2xl md:text-4xl font-bold text-[#0B1F3B]">
            Our Story
          </h2>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            The word <strong className="font-semibold text-[#C59B27]">"Marudhar"</strong> represents the heart of Rajasthan—the magnificent desert land known for its royal legacy, vibrant traditions, warm hospitality, and timeless beauty.
          </p>
          <div className="bg-stone-50 border-l-4 border-[#C59B27] p-6 rounded-r-2xl my-6 shadow-xs border border-stone-200">
            <h3 className="font-bold text-[#0B1F3B] text-base mb-2 flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#C59B27]" />
              Our Vision
            </h3>
            <p className="text-stone-700 text-sm font-medium leading-relaxed italic">
              "To provide authentic, personalized, and unforgettable travel experiences while showcasing the true spirit of Rajasthan and India."
            </p>
          </div>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            Since our inception in <strong className="font-semibold text-[#0B1F3B]">2012</strong>, we have proudly welcomed travelers from across the globe, helping them experience India beyond guidebooks and tourist trails.
          </p>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            Our local expertise allows us to introduce guests not only to world-famous monuments but also to hidden gems, traditional villages, local cuisine, artisan communities, cultural festivals, and unforgettable experiences that make every journey truly special.
          </p>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            Unlike large online travel portals that offer standardized packages, we personally design every itinerary to reflect your travel goals, preferences, and expectations.
          </p>
          <div className="pt-2 text-center md:text-left">
            <span className="font-playfair text-lg md:text-xl font-bold text-[#C59B27]">
              Travel is not about selling packages. It is about creating memories.
            </span>
          </div>
        </section>

        {/* Section 3: Why Travelers Choose Us */}
        <section className="space-y-8 border-b border-stone-200 pb-12">
          <h2 className="font-playfair text-2xl md:text-4xl font-bold text-[#0B1F3B]">
            Why Travelers Choose Marudhar Tours India
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "13+ Years of Experience",
                desc: "Since 2012, we have been creating personalized journeys that combine comfort, authenticity, and exceptional service."
              },
              {
                title: "Local Rajasthan Experts",
                desc: "Being based in Jaipur gives us unmatched local knowledge of Rajasthan's heritage, culture, hidden attractions, luxury hotels, festivals, wildlife, and authentic experiences."
              },
              {
                title: "Tailor-Made Holidays",
                desc: "No two travelers are the same. Every tour is customized according to your interests, travel duration, accommodation preferences, and budget."
              },
              {
                title: "Carefully Selected Hotels",
                desc: "From heritage palaces and boutique hotels to luxury resorts and desert camps, we recommend accommodations that meet our standards of comfort, hospitality, cleanliness, and value."
              },
              {
                title: "Comfortable Private Transportation",
                desc: "Travel safely with professional drivers, clean vehicles, and personalized transportation throughout your journey."
              },
              {
                title: "Honest & Transparent Pricing",
                desc: "No hidden costs. No surprise charges. Only carefully planned holidays with complete transparency."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-stone-50 p-6 rounded-2xl border border-stone-200 shadow-2xs hover:shadow-xs transition-shadow space-y-2">
                <h3 className="font-bold text-base text-[#0B1F3B] flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C59B27] shrink-0" />
                  {feature.title}
                </h3>
                <p className="text-xs md:text-sm text-stone-600 leading-relaxed pl-7">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Authentic Experiences Sub-list */}
          <div className="bg-stone-50 border border-stone-200 p-6 rounded-2xl space-y-4">
            <h3 className="font-bold text-base text-[#0B1F3B]">
              Authentic Experiences You Will Discover:
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs md:text-sm text-stone-700 font-medium">
              {[
                "Heritage walks", "Village experiences", "Camel safaris",
                "Local cuisine", "Folk music & dance", "Traditional festivals",
                "Artisan workshops", "Wildlife adventures", "Photography experiences"
              ].map((exp, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-stone-200 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#C59B27]" />
                  <span>{exp}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-stone-50 border border-stone-200 p-5 rounded-2xl text-center md:text-left space-y-1">
            <h4 className="font-bold text-[#0B1F3B] text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
              Dedicated Support
            </h4>
            <p className="text-xs md:text-sm text-stone-700">
              From your first inquiry until your safe return home, our travel experts remain available to assist you at every stage of your journey.
            </p>
          </div>
        </section>

        {/* Section 4: Our Expertise */}
        <section className="space-y-6 border-b border-stone-200 pb-12">
          <h2 className="font-playfair text-2xl md:text-4xl font-bold text-[#0B1F3B]">
            Our Expertise
          </h2>
          <p className="text-sm text-stone-600">
            Marudhar Tours India offers a complete range of travel experiences, including:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs md:text-sm">
            {[
              "Rajasthan Tour Packages", "Luxury Rajasthan Tours", "Private Rajasthan Tours",
              "Golden Triangle Tours", "Rajasthan Wildlife Tours", "Rajasthan Cultural Tours",
              "Heritage Hotel Experiences", "Rajasthan Desert Tours", "Honeymoon Packages",
              "Family Holidays", "Women-Friendly Tours", "Senior Citizen Tours",
              "Photography Tours", "Spiritual & Temple Tours", "Festival Tours",
              "Corporate & Incentive Tours", "Luxury Car Rental with Driver", "Hotel Reservations",
              "Multi-State India Tour Packages"
            ].map((item, idx) => (
              <div key={idx} className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 font-medium text-stone-800 flex items-center gap-2.5 shadow-2xs hover:border-[#C59B27]/40 transition-colors">
                <Award className="w-4 h-4 text-[#C59B27] shrink-0" />
                {item}
              </div>
            ))}
          </div>
          <p className="text-xs md:text-sm text-stone-500 pt-2 italic">
            Every itinerary is designed with attention to detail to ensure comfort, flexibility, and authentic local experiences.
          </p>
        </section>

        {/* Section 5: Experience Rajasthan Beyond Tourism */}
        <section className="space-y-6 border-b border-stone-200 pb-12">
          <h2 className="font-playfair text-2xl md:text-4xl font-bold text-[#0B1F3B]">
            Experience Rajasthan Beyond Tourism
          </h2>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            Rajasthan is more than magnificent forts and royal palaces.
          </p>
          <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-3">
            {[
              "It is the aroma of freshly prepared traditional cuisine.",
              "The sound of folk musicians beneath ancient forts.",
              "The colorful markets of Jaipur.",
              "The peaceful lakes of Udaipur.",
              "The golden sunsets over the Thar Desert.",
              "The thrill of spotting wildlife in Ranthambore.",
              "The warmth of smiling locals welcoming you into centuries-old traditions."
            ].map((line, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-stone-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0" />
                <span>{line}</span>
              </div>
            ))}
          </div>
          <p className="text-base font-bold text-[#0B1F3B] pt-2 text-center md:text-left">
            Our mission is to help you experience Rajasthan not as a tourist—but as a welcomed guest.
          </p>
        </section>

        {/* Section 6: Responsible & Sustainable Tourism */}
        <section className="space-y-6 border-b border-stone-200 pb-12">
          <h2 className="font-playfair text-2xl md:text-4xl font-bold text-[#0B1F3B]">
            Responsible & Sustainable Tourism
          </h2>
          <p className="text-sm md:text-base text-stone-700 leading-relaxed">
            We believe travel should create positive impacts for both visitors and local communities. Marudhar Tours India actively supports responsible tourism by encouraging:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs md:text-sm">
            {["Local guides", "Heritage conservation", "Traditional handicrafts", "Family-owned businesses", "Eco-conscious travel practices", "Respect for local culture"].map((point, idx) => (
              <div key={idx} className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 text-stone-800 font-medium flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
          <p className="text-xs md:text-sm text-stone-500 italic">
            Through responsible travel, we help preserve Rajasthan's incredible heritage for future generations.
          </p>
        </section>

        {/* Section 7: Our Commitment & Values */}
        <section className="space-y-6 border-b border-stone-200 pb-12">
          <h2 className="font-playfair text-2xl md:text-4xl font-bold text-[#0B1F3B]">
            Our Commitment
          </h2>
          <p className="text-sm text-stone-600">
            Every journey we plan is built upon four core principles:
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: "Personalization", desc: "Every itinerary is uniquely designed." },
              { title: "Authenticity", desc: "Real experiences. Real people. Real Rajasthan." },
              { title: "Quality", desc: "Trusted hotels. Professional transportation. Reliable service." },
              { title: "Hospitality", desc: 'Because in Rajasthan, "Atithi Devo Bhava" — The Guest is God.' }
            ].map((c, idx) => (
              <div key={idx} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-1.5 hover:border-[#C59B27]/50 transition-colors">
                <h3 className="font-bold text-[#0B1F3B] text-base">{c.title}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 8: Vision & Mission Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-stone-200 pb-12">
          <div className="bg-stone-50 p-8 rounded-3xl space-y-3 shadow-md border-2 border-[#C59B27]/40 relative overflow-hidden">
            <span className="text-xs text-[#C59B27] font-bold uppercase tracking-widest block">Our Vision</span>
            <p className="text-sm md:text-base leading-relaxed text-stone-800 font-medium">
              To become one of India's most trusted and respected destination management companies by delivering exceptional travel experiences that celebrate Rajasthan's heritage, culture, and hospitality.
            </p>
          </div>

          <div className="bg-stone-50 p-8 rounded-3xl space-y-3 shadow-md border-2 border-[#C59B27]/40 relative overflow-hidden">
            <span className="text-xs text-[#C59B27] font-bold uppercase tracking-widest block">Our Mission</span>
            <p className="text-sm md:text-base leading-relaxed text-stone-800 font-medium">
              To inspire travelers from around the world through carefully crafted journeys that combine authenticity, comfort, professionalism, and unforgettable experiences.
            </p>
          </div>
        </section>

        {/* Section 9: Begin Your Rajasthan Journey Callout & Contact Info */}
        <section className="bg-gradient-to-br from-amber-50 via-stone-50 to-amber-50/80 text-stone-900 rounded-3xl p-8 md:p-12 text-center space-y-8 shadow-xl border-2 border-[#C59B27]/40 relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-4 relative z-10">
            <h2 className="font-playfair text-2xl md:text-4xl font-bold text-[#0B1F3B]">
              Begin Your Rajasthan Journey With Confidence
            </h2>
            <p className="text-sm md:text-base text-stone-700 leading-relaxed">
              Whether you're planning your first visit to Rajasthan, celebrating a special occasion, exploring India's royal heritage, or seeking a luxury private holiday, Marudhar Tours India is here to make every moment extraordinary.
            </p>
            <p className="text-sm md:text-base text-stone-800 font-semibold text-[#0B1F3B]">
              Since 2012, we have proudly shared the magic of Rajasthan with travelers from across the world. Now it's your turn. Let's create your perfect journey together.
            </p>
          </div>

          <div className="pt-6 border-t border-stone-300/80 max-w-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-stone-800 font-medium relative z-10">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#C59B27]" />
              <span>Jaipur, Rajasthan, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-4 text-[#C59B27]" />
              <Link href="https://www.marudhartoursindia.com" className="text-[#0B1F3B] hover:text-[#C59B27] font-bold transition-colors">
                www.marudhartoursindia.com
              </Link>
            </div>
          </div>

          <div className="space-y-1 relative z-10 pt-4 border-t border-stone-300/80 max-w-sm mx-auto">
            <h3 className="font-playfair text-xl font-bold text-[#0B1F3B]">Marudhar Tours India</h3>
            <p className="text-xs text-[#C59B27] font-bold tracking-wide uppercase">Trusted Rajasthan Tour Operator Since 2012</p>
            <p className="text-xs text-stone-600 italic pt-2">
              Creating authentic journeys, unforgettable memories, and lifelong connections with Rajasthan.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}
