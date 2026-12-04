"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, RotateCcw, SlidersHorizontal, ArrowUpDown, Download, FileText, X, AlertTriangle, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TravelPackage, Destination } from "@/lib/api";
import {
  buildSearchIndex,
  resolveLocationSearch,
  packageMatchesDestinationOrQuery,
  type LocationSearchResolution,
} from "@/lib/searchLocations";
import { PackageCard } from "./PackageCard";
import { Button } from "../ui/Button";
import { LocationSearchBar } from "../search/LocationSearchBar";
import Link from "next/link";

interface PackagesClientProps {
  initialPackages: TravelPackage[];
  destinations: Destination[];
  hideDurationAndPDF?: boolean;
  hideSidebarAndHeader?: boolean;
  showCompactSearch?: boolean;
}

const DURATION_OPTIONS = [
  { label: "All Durations", value: "" },
  { label: "1 Day", value: "1" },
  { label: "2 Days", value: "2" },
  { label: "3 Days", value: "3" },
  { label: "4 Days", value: "4" },
  { label: "5 Days", value: "5" },
  { label: "6–9 Days", value: "6-9" },
  { label: "10+ Days", value: "10+" },
] as const;

function getPackageDurationDays(pkg: TravelPackage): number | null {
  const dur = (pkg.meta?.duration || "").trim();
  const numMatch = dur.match(/(\d+)\s*Day/i) || dur.match(/^(\d+)$/);
  if (numMatch) {
    return parseInt(numMatch[1], 10);
  }
  if (/same\s*day|full\s*day|one\s*day/i.test(dur) || pkg.slug.startsWith("same-day-")) {
    return 1;
  }
  if (pkg.meta?.day_wise_itinerary && pkg.meta.day_wise_itinerary.length > 0) {
    return pkg.meta.day_wise_itinerary.length;
  }
  return null;
}

function matchesDurationFilter(days: number | null, filterVal: string): boolean {
  if (!filterVal) return true;
  if (days === null) return false;
  if (filterVal === "1") return days === 1;
  if (filterVal === "2") return days === 2;
  if (filterVal === "3") return days === 3;
  if (filterVal === "4") return days === 4;
  if (filterVal === "5") return days === 5;
  if (filterVal === "short") return days >= 1 && days <= 5;
  if (filterVal === "medium" || filterVal === "6-9") return days >= 6 && days <= 9;
  if (filterVal === "long" || filterVal === "10+") return days >= 10;
  return true;
}

function getPackageCategories(pkg: TravelPackage): string[] {
  const cats = (pkg.categories_names || []).map((c) => c.trim()).filter(Boolean);
  const days = getPackageDurationDays(pkg);
  if ((days === 1 || pkg.slug.startsWith("same-day-")) && !cats.includes("Same Day Tour")) {
    cats.push("Same Day Tour");
  }
  return cats;
}

export function PackagesClient({
  initialPackages,
  destinations,
  hideDurationAndPDF = false,
  hideSidebarAndHeader = false,
  showCompactSearch = false,
}: PackagesClientProps) {
  const router = useRouter();
  const [search, setSearch] = React.useState("");
  const [selectedDest, setSelectedDest] = React.useState("");
  const [selectedCat, setSelectedCat] = React.useState("");
  const [durationFilter, setDurationFilter] = React.useState("");
  const [sortBy, setSortBy] = React.useState("featured");
  const [isDownloading, setIsDownloading] = React.useState(false);
  const [searchWarning, setSearchWarning] = React.useState<
    Extract<LocationSearchResolution, { status: "spelling_mistake" | "not_found" }> | null
  >(null);

  const searchIndex = React.useMemo(
    () => buildSearchIndex(destinations, initialPackages),
    [destinations, initialPackages]
  );

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // Colors
      const primaryColor = [10, 34, 64]; // #0A2240
      const accentColor = [98, 2, 28]; // #62021c
      const textColor = [51, 51, 51]; // #333333

      let y = 25;
      const margin = 20;
      const contentWidth = 170; // 210 - 20*2
      const pageHeight = 297;

      const checkPageOverflow = (heightNeeded: number) => {
        if (y + heightNeeded > pageHeight - margin) {
          doc.addPage();
          y = margin + 5;
        }
      };

      const addHeading1 = (text: string) => {
        checkPageOverflow(15);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(24);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text(text, margin, y);
        y += 12;
      };

      const addHeading2 = (text: string) => {
        checkPageOverflow(12);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
        doc.text(text, margin, y);
        y += 8;
      };

      const addHeading3 = (text: string) => {
        checkPageOverflow(10);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text(text, margin, y);
        y += 6;
      };

      const addParagraph = (text: string) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        doc.setTextColor(textColor[0], textColor[1], textColor[2]);
        const lines = doc.splitTextToSize(text, contentWidth);
        const heightNeeded = lines.length * 5;
        checkPageOverflow(heightNeeded + 4);
        doc.text(lines, margin, y, { align: "justify", maxWidth: contentWidth });
        y += heightNeeded + 4;
      };

      const addBullet = (boldPrefix: string, text: string) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        doc.setTextColor(textColor[0], textColor[1], textColor[2]);
        
        const fullText = boldPrefix ? `•  ${boldPrefix}: ${text}` : `•  ${text}`;
        const lines = doc.splitTextToSize(fullText, contentWidth - 8);
        const heightNeeded = lines.length * 5;
        checkPageOverflow(heightNeeded + 3);

        if (boldPrefix) {
          doc.setFont("helvetica", "bold");
          doc.text(`•  ${boldPrefix}:`, margin, y);
          doc.setFont("helvetica", "normal");
          // Calculate width of prefix to offset the rest of the text
          const prefixWidth = doc.getTextWidth(`•  ${boldPrefix}: `);
          const remainingTextLines = doc.splitTextToSize(text, contentWidth - 8 - prefixWidth);
          doc.text(remainingTextLines, margin + prefixWidth, y, { maxWidth: contentWidth - 8 - prefixWidth });
        } else {
          doc.text(lines, margin, y, { maxWidth: contentWidth - 8 });
        }
        
        y += heightNeeded + 3;
      };

      // Document Generation
      addHeading1("Rajasthan Travel Guide");
      addParagraph("Rajasthan is one of India’s most beautiful travel destinations, known for royal forts, palaces, desert safaris, colorful markets, heritage hotels, traditional food, folk music, and warm hospitality.");
      
      y += 4;
      addHeading2("Best Time To Visit");
      addParagraph("October to March is the best time to visit Rajasthan because the weather is comfortable for sightseeing, road trips, desert activities, and photography.");

      y += 4;
      addHeading2("Top Places To Visit");
      
      addHeading3("Jaipur");
      addParagraph("Known as the Pink City. Visit Amber Fort, Hawa Mahal, City Palace, Jantar Mantar, Jal Mahal, Nahargarh Fort, and local bazaars.");

      addHeading3("Jodhpur");
      addParagraph("Known as the Blue City. Visit Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Clock Tower Market, and old blue streets.");

      addHeading3("Udaipur");
      addParagraph("Known as the City of Lakes. Visit City Palace, Lake Pichola, Fateh Sagar Lake, Jag Mandir, Saheliyon Ki Bari, and Monsoon Palace.");

      addHeading3("Jaisalmer");
      addParagraph("Known as the Golden City. Visit Jaisalmer Fort, Patwon Ki Haveli, Gadisar Lake, Sam Sand Dunes, desert camp, camel safari, and folk dance shows.");

      addHeading3("Bikaner");
      addParagraph("Known as Camel Country. Visit Junagarh Fort, Karni Mata Temple, Camel Research Centre, Rampuria Havelis, and local markets.");

      y += 4;
      addHeading2("Popular Tour Routes");
      addBullet("Golden Triangle", "Delhi – Agra – Jaipur");
      addBullet("Rajasthan Heritage Tour", "Jaipur – Jodhpur – Udaipur");
      addBullet("Desert Tour", "Jaipur – Bikaner – Jaisalmer – Jodhpur");
      addBullet("Culture Tour", "Delhi – Agra – Jaipur – Khajuraho – Varanasi");

      y += 4;
      addHeading2("Services");
      addParagraph("Private car, hotel booking, guide service, desert safari, airport pickup, customized itinerary, family tours, honeymoon tours, group tours, and heritage tours.");

      y += 4;
      addHeading2("Important Note");
      addParagraph("All services are chargeable and will be provided only as per the confirmed package. No service is complimentary unless clearly mentioned in the inclusions.");

      y += 4;
      addHeading2("Travel Tips");
      addParagraph("Carry comfortable shoes, sunscreen, sunglasses, light clothes for day, warm clothes for winter nights, and book hotels/desert camps in advance during peak season.");

      y += 4;
      addHeading2("Plan Your Trip");
      addParagraph("Rajasthan is perfect for travelers who want heritage, culture, desert, luxury, photography, shopping, and royal Indian experiences in one journey.");

      // Save Document
      doc.save("Rajasthan_Travel_Guide.pdf");
    } catch (error) {
      console.error("Failed to generate PDF:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  // Read URL search params on mount
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("search")) setSearch(params.get("search") || "");
      if (params.get("destination")) setSelectedDest(params.get("destination") || "");
      if (params.get("duration")) setDurationFilter(params.get("duration") || "");
    }
  }, []);

  // Get unique categories across all packages
  const categories = React.useMemo(() => {
    const cats = new Set<string>();
    initialPackages.forEach((pkg) => {
      getPackageCategories(pkg).forEach((cat) => cats.add(cat));
    });
    return Array.from(cats).sort((a, b) => a.localeCompare(b));
  }, [initialPackages]);

  // Count packages per duration option for clear UI visibility
  const durationCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const opt of DURATION_OPTIONS) {
      if (!opt.value) {
        counts[opt.value] = initialPackages.length;
      } else {
        counts[opt.value] = initialPackages.filter((pkg) =>
          matchesDurationFilter(getPackageDurationDays(pkg), opt.value)
        ).length;
      }
    }
    return counts;
  }, [initialPackages]);

  // Reset all filters helper
  const handleReset = () => {
    setSearch("");
    setSelectedDest("");
    setSelectedCat("");
    setDurationFilter("");
    setSortBy("featured");
    setSearchWarning(null);
  };

  // Explicit sidebar search submit -> redirect to exact page if matched, else warn on spelling mistake
  const handleSidebarSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = search.trim();
    if (!trimmed) {
      setSearchWarning(null);
      return;
    }
    const resolution = resolveLocationSearch(trimmed, searchIndex);
    if (resolution.status === "match") {
      setSearchWarning(null);
      router.push(resolution.item.href);
      return;
    }
    if (resolution.status === "spelling_mistake" || resolution.status === "not_found") {
      setSearchWarning(resolution);
    }
  };

  // Filtering Logic
  const filteredPackages = React.useMemo(() => {
    return initialPackages
      .filter((pkg) => {
        // Keyword Search (covers title, slug, destination, highlights, overview, itinerary)
        if (search) {
          const matchedDest = destinations.find((d) =>
            d.title.rendered.toLowerCase().includes(search.toLowerCase().trim())
          );
          if (!packageMatchesDestinationOrQuery(pkg, matchedDest || null, search)) {
            return false;
          }
        }

        // Destination Filter (supports destination_id OR location name/itinerary match)
        if (selectedDest) {
          const dest = destinations.find((d) => d.slug === selectedDest);
          if (dest && !packageMatchesDestinationOrQuery(pkg, dest)) return false;
        }

        // Category Filter
        if (selectedCat && !getPackageCategories(pkg).includes(selectedCat)) return false;

        // Duration Filter (exact days + ranges)
        if (durationFilter) {
          const days = getPackageDurationDays(pkg);
          if (!matchesDurationFilter(days, durationFilter)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "duration" || sortBy === "duration-desc") {
          return (getPackageDurationDays(b) ?? 0) - (getPackageDurationDays(a) ?? 0);
        }
        if (sortBy === "duration-asc") {
          return (getPackageDurationDays(a) ?? 999) - (getPackageDurationDays(b) ?? 999);
        }
        return 0; // default featured / no-sort
      });
  }, [initialPackages, destinations, search, selectedDest, selectedCat, durationFilter, sortBy]);

  return (
    <div className={hideSidebarAndHeader ? "w-full" : "grid grid-cols-1 lg:grid-cols-4 gap-12"}>
      {/* Sidebar Filters */}
      {!hideSidebarAndHeader && (
        <aside className="lg:col-span-1 space-y-8 p-6 border h-fit bg-white border-stone-200 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
            <h3 className="text-lg font-bold flex items-center text-foreground font-modern-serif text-[#62021c]">
              <SlidersHorizontal size={18} className="mr-2 text-accent" />
              Filters
            </h3>
            <button
              onClick={handleReset}
              className="text-[10px] uppercase tracking-widest text-foreground/50 hover:text-accent flex items-center transition-colors cursor-pointer"
            >
              <RotateCcw size={12} className="mr-1" />
              Reset
            </button>
          </div>

          {/* 1. Keyword Search */}
          <form onSubmit={handleSidebarSearchSubmit} className="space-y-2.5">
            <label
              htmlFor="packages-sidebar-search"
              className="text-[10px] uppercase tracking-wider text-accent font-semibold block"
            >
              Location / Package Search
            </label>
            <div className="relative">
              <input
                id="packages-sidebar-search"
                type="text"
                placeholder="e.g. Jaipur, Delhi, Ranakpur..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSearchWarning(null);
                }}
                className="no-focus-ring w-full bg-[var(--card-bg)] border border-[var(--border-color)] px-4 py-2.5 pl-10 pr-8 text-sm focus:outline-none focus:border-[#0B1F3B] text-foreground rounded-lg"
              />
              <Search size={16} className="absolute left-3.5 top-3 text-foreground/45 pointer-events-none" />
              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSearchWarning(null);
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-2.5 p-0.5 rounded text-foreground/50 hover:text-foreground cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0B1F3B] hover:bg-[#163660] text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
            >
              <Search size={14} />
              <span>Search Location</span>
            </button>

            {searchWarning && (
              <div
                role="alert"
                className="rounded-lg border border-amber-300 bg-[#FFFBF2] p-3 space-y-2 text-xs"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle size={14} className="text-amber-700 shrink-0 mt-0.5" />
                  <p className="font-semibold text-stone-900">
                    {searchWarning.status === "spelling_mistake"
                      ? `Spelling mistake: "${searchWarning.query}" — kripya sahi spelling chunein:`
                      : `"${searchWarning.query}" page available nahi hai.`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(searchWarning.status === "spelling_mistake"
                    ? searchWarning.suggestions
                    : searchWarning.popularLocations
                  ).map((item) => (
                    <button
                      key={`${item.href}-${item.name}`}
                      type="button"
                      onClick={() => router.push(item.href)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-stone-300 bg-white hover:bg-[#0B1F3B] hover:text-white text-stone-900 text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      <Sparkles size={11} className="text-accent" />
                      <span>{item.name}</span>
                      <ArrowRight size={11} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>

          {/* 2. Destination Filter */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-wider text-accent font-semibold block">
              Destination
            </label>
            <select
              value={selectedDest}
              onChange={(e) => setSelectedDest(e.target.value)}
              className="w-full bg-[var(--card-bg)] border border-[var(--border-color)] px-4 py-2.5 text-sm focus:outline-none focus:border-accent text-foreground cursor-pointer"
            >
              <option value="">All Destinations</option>
              {destinations.map((dest) => (
                <option key={dest.slug} value={dest.slug}>
                  {dest.title.rendered.trim()}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Category Filter */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-wider text-accent font-semibold block">
              Travel Style / Category
            </label>
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full bg-[var(--card-bg)] border border-[var(--border-color)] px-4 py-2.5 text-sm focus:outline-none focus:border-accent text-foreground cursor-pointer"
            >
              <option value="">All Styles</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Duration Filter */}
          {!hideDurationAndPDF && (
            <div className="space-y-2.5">
              <label className="text-[10px] uppercase tracking-wider text-accent font-semibold block">
                Duration (Days)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {DURATION_OPTIONS.map((dur) => {
                  const isActive = durationFilter === dur.value;
                  const count = durationCounts[dur.value] ?? 0;
                  return (
                    <button
                      key={dur.value || "all"}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setDurationFilter(dur.value)}
                      className={`px-2.5 py-2 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer flex items-center justify-between gap-1 ${
                        isActive
                          ? "bg-[#0B1F3B] text-white border-[#0B1F3B] font-semibold"
                          : "bg-white text-stone-800 border-stone-200 hover:border-[#0B1F3B]/50 hover:bg-stone-50"
                      }`}
                    >
                      <span className="truncate">{dur.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded ${
                          isActive ? "bg-white/20 text-white" : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* PDF Download Section */}
          {!hideDurationAndPDF && (
            <div className="pt-6 border-t border-stone-200 space-y-4">
              <div className="flex items-center space-x-2 text-accent">
                <FileText size={18} />
                <h4 className="text-[10px] uppercase tracking-wider font-bold">Offline Guide</h4>
              </div>
              <p className="text-[11px] text-foreground/70 font-light leading-relaxed">
                Get the complete Rajasthan Travel Guide PDF for offline reading during your trip.
              </p>
              <Button
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="w-full flex items-center justify-center space-x-2 bg-[#0A2240] hover:bg-[#123057] text-white text-xs py-2.5 px-4 rounded-lg cursor-pointer transition-colors shadow-sm disabled:bg-stone-300"
              >
                <Download size={13} className={isDownloading ? "animate-pulse" : ""} />
                <span>{isDownloading ? "Generating..." : "Download PDF"}</span>
              </Button>
            </div>
          )}
        </aside>
      )}

      {/* Main Listing Area */}
      <main className={hideSidebarAndHeader ? "w-full space-y-8" : "lg:col-span-3 space-y-8"}>
        {/* Optional Compact Search Bar (e.g. Same Day Tours page) */}
        {showCompactSearch && (
          <div className="max-w-2xl">
            <LocationSearchBar
              destinations={[]}
              packages={initialPackages}
              variant="page"
              label="Search Tour Location"
              placeholder="Search city (e.g. Jaipur, Delhi, Ranakpur, Agra...)"
              onQueryChange={setSearch}
              syncLiveIndex={false}
            />
          </div>
        )}
        {/* Sort header */}
        {!hideSidebarAndHeader && (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[var(--border-color)] pb-4 space-y-4 sm:space-y-0">
            <p className="text-xs text-foreground/60 font-light">
              Showing <span className="font-semibold text-foreground">{filteredPackages.length}</span> luxury voyages
            </p>

            <div className="flex items-center space-x-3 text-xs w-full sm:w-auto">
              <ArrowUpDown size={14} className="text-accent shrink-0" />
              <span className="text-[10px] uppercase tracking-widest text-foreground/50 font-semibold shrink-0">Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border border-[var(--border-color)] px-3 py-1.5 focus:outline-none focus:border-accent text-foreground text-xs cursor-pointer w-full sm:w-auto"
              >
                <option value="featured">Featured / Default</option>
                <option value="duration-asc">Duration: Shortest First</option>
                <option value="duration">Duration: Longest First</option>
              </select>
            </div>
          </div>
        )}

        {/* Packages Grid */}
        <AnimatePresence mode="popLayout">
          {filteredPackages.length > 0 ? (
            <motion.div
              layout
              className={hideSidebarAndHeader ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" : "grid grid-cols-1 md:grid-cols-2 gap-8"}
            >
              {filteredPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <PackageCard pkg={pkg} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 px-6 bg-stone-50 rounded-2xl border border-stone-200 space-y-5"
            >
              <p className="text-base md:text-lg font-bold text-stone-900 font-modern-serif">
                {durationFilter
                  ? `No ${
                      DURATION_OPTIONS.find((d) => d.value === durationFilter)?.label || durationFilter
                    } packages match your selection.`
                  : "No packages match your search criteria."}
              </p>
              <p className="text-xs md:text-sm text-stone-600 font-light max-w-md mx-auto">
                Don&apos;t worry! We can craft a custom itinerary for your exact number of days, or you can switch to available durations below.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <Link
                  href={
                    /^\d+$/.test(durationFilter)
                      ? `/custom-package?duration=${durationFilter}`
                      : "/custom-package"
                  }
                >
                  <Button className="bg-accent hover:bg-accent-hover text-white rounded-full px-6 font-extrabold text-xs uppercase tracking-wider shadow-sm">
                    {durationFilter && /^\d+$/.test(durationFilter)
                      ? `Customize ${durationFilter} Day Tour`
                      : "Customize Your Tour"}
                  </Button>
                </Link>
                <Button variant="outline" onClick={handleReset} className="rounded-full px-6 text-xs uppercase tracking-wider">
                  Reset Filters
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
