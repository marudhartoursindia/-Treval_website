"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, Globe, Search, ChevronDown, Mail } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { buildSearchIndex, type SearchIndexItem } from "@/lib/searchLocations";
import { NavbarSearch } from "../search/NavbarSearch";
import { LocationSearchBar } from "../search/LocationSearchBar";

function setGoogleTranslateCookie(langCode: string) {
  if (typeof document !== "undefined") {
    document.cookie = `googtrans=/en/${langCode}; path=/`;
  }
}

const LANGUAGES = [
  { code: "en", name: "English", nativeName: "English (EN)" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी (HI)" },
  { code: "ja", name: "Japanese", nativeName: "日本語 (JA)" },
  { code: "es", name: "Spanish", nativeName: "Español (ES)" },
  { code: "fr", name: "French", nativeName: "Français (FR)" },
  { code: "de", name: "German", nativeName: "Deutsch (DE)" },
  { code: "it", name: "Italian", nativeName: "Italiano (IT)" },
  { code: "ru", name: "Russian", nativeName: "Русский (RU)" },
  { code: "zh-CN", name: "Chinese (Simplified)", nativeName: "中文 (ZH)" },
  { code: "ar", name: "Arabic", nativeName: "العربية (AR)" },
  { code: "pt", name: "Portuguese", nativeName: "Português (PT)" },
  { code: "ko", name: "Korean", nativeName: "한국어 (KO)" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe (TR)" },
  { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt (VI)" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands (NL)" },
  { code: "pl", name: "Polish", nativeName: "Polski (PL)" },
  { code: "sv", name: "Swedish", nativeName: "Svenska (SV)" },
  { code: "no", name: "Norwegian", nativeName: "Norsk (NO)" },
  { code: "da", name: "Danish", nativeName: "Dansk (DA)" },
  { code: "fi", name: "Finnish", nativeName: "Suomi (FI)" },
  { code: "cs", name: "Czech", nativeName: "Čeština (CS)" },
  { code: "el", name: "Greek", nativeName: "Ελληνικά (EL)" },
  { code: "he", name: "Hebrew", nativeName: "עברית (HE)" },
  { code: "th", name: "Thai", nativeName: "ไทย (TH)" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia (ID)" },
  { code: "ms", name: "Malay", nativeName: "Bahasa Melayu (MS)" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা (BN)" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ (PA)" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી (GU)" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ் (TA)" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు (TE)" },
  { code: "mr", name: "Marathi", nativeName: "मराठी (MR)" }
];

const NAVIGATION_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  {
    label: "Tour Packages",
    children: [
      { label: "Packages", href: "/packages" },
      { label: "Same Day Tour", href: "/same-tour" },
      { label: "Golden Triangle", href: "/golden-triangle" },
      { label: "Taj with Varanasi", href: "/taj-varanasi" },
      { label: "Taj with Khajuraho & Varanasi", href: "/taj-khajuraho-varanasi" },
      { label: "Customised Tour", href: "/custom-package" },
      { label: "Travel Guide", href: "/travel-guide" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

interface HeaderProps {
  initialSearchItems?: SearchIndexItem[];
}

export function Header({ initialSearchItems }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [expandedDropdown, setExpandedDropdown] = React.useState<string | null>(null);
  const pathname = usePathname();
  const [currentLang, setCurrentLang] = React.useState("en");
  const [langDropdownOpen, setLangDropdownOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const searchItems = React.useMemo(
    () => initialSearchItems ?? buildSearchIndex([], []),
    [initialSearchItems]
  );

  React.useEffect(() => {
    const getLanguage = () => {
      const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
      if (match && match[1]) {
        setCurrentLang(match[1]);
      } else {
        setCurrentLang("en");
      }
    };
    setTimeout(getLanguage, 1000);
  }, []);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (langCode: string) => {
    setCurrentLang(langCode);
    setGoogleTranslateCookie(langCode);
    const select = document.querySelector(".goog-te-combo") as HTMLSelectElement;
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
    setExpandedDropdown(null);
  }, [pathname]);

  const filteredLanguages = LANGUAGES.filter(
    (lang) =>
      lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentLangObj = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md border-b border-stone-200">
      {/* Top utility row */}
      <div className="bg-[#0A2240] text-white text-xs uppercase tracking-wider py-2 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <span className="flex items-center space-x-1.5 font-bold text-accent">
            <PhoneCall size={12} />
            <span>+91 95095 99502</span>
          </span>
          <span className="hidden sm:inline text-white/60">|</span>
          <a href="mailto:info@marudhartoursindia.com" className="hidden sm:inline-flex items-center space-x-1.5 text-white hover:text-accent transition-colors font-medium">
            <Mail size={12} className="text-accent" />
            <span>info@marudhartoursindia.com</span>
          </a>
        </div>
        <div className="flex items-center space-x-4">
          {/* Language switcher */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded px-2.5 py-1 text-[11px] font-semibold transition-all text-white focus:outline-none"
              aria-label="Select language"
            >
              <Globe size={12} className="text-accent" />
              <span>{currentLangObj.nativeName}</span>
              <ChevronDown size={10} className={cn("transition-transform duration-200", langDropdownOpen && "rotate-180")} />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-64 bg-white border border-stone-200 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                {/* Search Header */}
                <div className="p-2 border-b border-stone-100 bg-stone-50 flex items-center space-x-2">
                  <Search size={14} className="text-stone-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search language / भाषा खोजें..."
                    className="w-full bg-transparent border-none text-xs text-stone-800 placeholder-stone-400 focus:outline-none py-1"
                    autoFocus
                  />
                </div>
                {/* Options list */}
                <div className="max-h-56 overflow-y-auto py-1 custom-scrollbar">
                  {filteredLanguages.length > 0 ? (
                    filteredLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          handleLanguageChange(lang.code);
                          setLangDropdownOpen(false);
                          setSearchQuery("");
                        }}
                        className={cn(
                          "w-full text-left px-3 py-2 text-xs transition-colors flex justify-between items-center",
                          currentLang === lang.code
                            ? "bg-accent/15 text-stone-900 font-bold"
                            : "text-stone-700 hover:bg-stone-50"
                        )}
                      >
                        <span>{lang.nativeName}</span>
                        {currentLang === lang.code && (
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        )}
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-4 text-xs text-stone-400 text-center">
                      No languages found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="px-6 md:px-12 py-2 flex justify-between items-center max-w-[1600px] mx-auto w-full">
        {/* Logo */}
        <Link
          href="/"
          className="group inline-flex items-center bg-[#0A2240] hover:bg-[#123057] border border-accent/40 rounded-xl px-4 py-1.5 transition-colors shrink-0"
        >
          <Image
            src="/logo.png"
            alt="Marudhar Tours India Logo"
            width={184}
            height={62}
            priority
            className="h-10 sm:h-11 md:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center space-x-4 xl:space-x-7">
          {NAVIGATION_ITEMS.map((item) => {
            if (item.children) {
              const isAnyChildActive = item.children.some((child) => pathname === child.href);
              return (
                <div key={item.label} className="relative group py-2 shrink-0">
                  <button
                    className={cn(
                      "text-[13px] xl:text-[14px] uppercase tracking-wider font-bold transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap",
                      isAnyChildActive ? "text-accent" : "text-stone-700 hover:text-accent"
                    )}
                  >
                    <span>{item.label}</span>
                  </button>
                  <div className="absolute top-full left-0 mt-1 w-60 bg-white border border-stone-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 flex flex-col py-2 rounded-lg">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "px-4 py-2.5 text-[12px] xl:text-[13px] uppercase tracking-wider font-semibold text-stone-700 hover:bg-stone-50 hover:text-accent",
                          pathname === child.href && "text-accent bg-accent/5"
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href || "#"}
                className={cn(
                  "text-[13px] xl:text-[14px] uppercase tracking-wider font-bold transition-colors py-2 whitespace-nowrap shrink-0",
                  isActive ? "text-accent" : "text-stone-700 hover:text-accent"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Hover-Slide Search inside Menu Bar */}
          <NavbarSearch initialItems={searchItems} />
        </nav>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-stone-700 hover:text-accent focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 z-40 bg-white border-b border-stone-200 shadow-2xl lg:hidden flex flex-col px-6 py-6 space-y-5 max-h-[calc(100dvh-7rem)] overflow-y-auto">
          <LocationSearchBar
            initialItems={searchItems}
            variant="compact"
            placeholder="Search location (Jaipur, Delhi...)"
            syncLiveIndex={true}
            onNavigate={() => setMobileMenuOpen(false)}
          />
          <div className="flex flex-col space-y-4">
            {NAVIGATION_ITEMS.map((item) => {
              if (item.children) {
                const isOpen = expandedDropdown === item.label;
                return (
                  <div key={item.label} className="space-y-2">
                    <button
                      onClick={() => setExpandedDropdown(isOpen ? null : item.label)}
                      className="w-full flex items-center justify-between text-xs uppercase tracking-wider font-bold text-stone-800 hover:text-accent py-1 text-left cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <span className="text-[9px]">{isOpen ? "▲" : "▼"}</span>
                    </button>
                    <div className={cn(
                      "overflow-hidden transition-all duration-300 ease-in-out",
                      isOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
                    )}>
                      <div className="flex flex-col space-y-3 pl-3 border-l border-stone-200 pt-2 pb-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-xs uppercase tracking-wider font-semibold text-stone-600 hover:text-accent"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href || "#"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-wider font-bold text-stone-800 hover:text-accent"
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
