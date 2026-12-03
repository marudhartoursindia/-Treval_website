import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { SiteSettings } from "@/lib/api";

interface FooterProps {
  settings?: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const whatsappNumber = settings?.whatsapp_number || "919509599502";
  const phoneNumber = settings?.phone_number || "+91 95095 99502";
  const contactEmail = settings?.contact_email || "info@marudhartoursindia.com";
  
  // Format the address with breaks if it has newlines
  const physicalAddress = settings?.physical_address || "P No2, Kamal Gatta Colony,\nTalkatora Road, Jaipur, Rajasthan — 302002";
  const addressLines = physicalAddress.split("\n");

  const facebookUrl = settings?.facebook_url || "https://www.facebook.com/MarudharToursIndia/";
  const instagramUrl = settings?.instagram_url || "https://www.instagram.com/marudhartoursindia/";
  const twitterUrl = settings?.twitter_url || "https://twitter.com/marudhartours";

  return (
    <footer className="relative bg-[#FAF9F6] text-stone-800 overflow-hidden border-t border-stone-200">
      
      {/* ── Top Fade Transition ── */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#FAF9F6] to-transparent z-10" />

      {/* ── Background Landscape Image with Soft Light Bleed ── */}
      <div className="absolute inset-0 w-full h-full opacity-[0.22] pointer-events-none select-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=1600"
          alt="Thar Desert Landscape background"
          fill
          className="object-cover object-bottom"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/80 to-transparent" />
      </div>

      {/* ── Main Footer Content Container ── */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-6 lg:col-span-4">
            <Link href="/" className="group flex items-center space-x-3 w-fit">
              <div className="relative w-12 h-12 overflow-hidden rounded-full border border-stone-300 bg-white flex-shrink-0 shadow-sm">
                <Image
                  src="/mti-logo.jpg"
                  alt="Marudhar Tours India Logo"
                  fill
                  className="object-cover scale-105"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-playfair text-base font-extrabold tracking-widest text-stone-900 group-hover:text-accent transition-colors leading-none">
                  MARUDHAR
                </span>
                <span className="text-[9px] tracking-[0.3em] uppercase text-accent font-extrabold leading-none mt-1.5">
                  Tours India
                </span>
              </div>
            </Link>

            <h3 className="font-playfair text-2xl font-bold text-stone-900 leading-snug max-w-sm">
              Your smart guide to Royal Rajasthan
            </h3>

            <p className="text-sm text-stone-700 leading-relaxed font-medium max-w-sm">
              Crafting bespoke luxury voyages, private guided heritage tours, and thrilling Thar desert camel safaris customized entirely to your style.
            </p>

            {/* Custom CTA Action button */}
            <div className="pt-2">
              <Link href="/custom-package">
                <button className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-extrabold py-3 px-6 rounded-full shadow-md transition-all text-xs uppercase tracking-wider cursor-pointer group">
                  <span>Create Custom Trip</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3 pt-3">
              {[
                { 
                  href: instagramUrl, 
                  label: "Instagram",
                  icon: (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  )
                },
                { 
                  href: facebookUrl, 
                  label: "Facebook",
                  icon: (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 8H7v3h2v9h3v-9h3.7l.3-3H12V6.5c0-.8.2-1 1-1h2.7V2H13c-2.9 0-4 1.4-4 3.8V8z" />
                    </svg>
                  )
                }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-stone-300 hover:border-stone-900 bg-white text-stone-700 hover:text-stone-900 transition-all duration-300 shadow-sm"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore Links */}
          <div className="space-y-5 lg:col-span-2 md:pl-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-900">
              Menu
            </h4>
            <ul className="space-y-3.5 text-sm font-semibold text-stone-600">
              {[
                { label: "Destinations", href: "/destinations" },
                { label: "Travel Packages", href: "/packages" },
                { label: "Custom Itinerary", href: "/custom-package" },
                { label: "Travel Gallery", href: "/gallery" },
                { label: "Our Story", href: "/about" }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link 
                    href={link.href} 
                    className="hover:text-stone-900 transition-colors inline-block relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-stone-900 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation / Legal */}
          <div className="space-y-5 lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-900">
              Navigation
            </h4>
            <ul className="space-y-3.5 text-sm font-semibold text-stone-600">
              {[
                { label: "Contact Us", href: "/contact" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link 
                    href={link.href} 
                    className="hover:text-stone-900 transition-colors inline-block relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-stone-900 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact/Inquiries */}
          <div className="space-y-5 lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-900">
              Contact Info
            </h4>
            <ul className="space-y-4 text-sm font-semibold text-stone-600">
              <li className="flex items-start gap-2.5">
                <MapPin size={17} className="text-stone-800 shrink-0 mt-0.5" />
                <span className="leading-relaxed font-medium">
                  {addressLines.map((line, idx) => (
                    <span key={idx}>
                      {line}
                      {idx < addressLines.length - 1 && <br />}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={17} className="text-stone-800 shrink-0" />
                <a href={`tel:${phoneNumber.replace(/\s+/g, '')}`} className="hover:text-stone-900 transition-colors">
                  {phoneNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={17} className="text-stone-800 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href={`mailto:${contactEmail}`} className="hover:text-stone-900 transition-colors break-all">
                    {contactEmail}
                  </a>
                  {contactEmail !== "sonusingh1985@gmail.com" && (
                    <a href="mailto:sonusingh1985@gmail.com" className="hover:text-stone-900 transition-colors break-all text-stone-500 font-normal">
                      sonusingh1985@gmail.com
                    </a>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom Info & Copyright ── */}
        <div className="border-t border-stone-200/60 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-600 font-medium">
          <p>© 2012  Marudhar Tours India. All rights reserved.</p>
          <div className="flex items-center space-x-2">
            <span>Built with ❤️ in Rajasthan</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
