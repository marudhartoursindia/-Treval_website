"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  X,
  AlertTriangle,
  ArrowRight,
  Compass,
  Sparkles,
} from "lucide-react";
import type { Destination, TravelPackage } from "@/lib/api";
import {
  buildSearchIndex,
  getLocationSuggestions,
  resolveLocationSearch,
  type SearchIndexItem,
  type LocationSearchResolution,
} from "@/lib/searchLocations";
import { cn } from "@/lib/utils";

interface LocationSearchBarProps {
  /** Initial server-rendered destinations for instant SSR/hydration */
  destinations?: Destination[];
  /** Initial server-rendered packages for instant SSR/hydration */
  packages?: TravelPackage[];
  /** Pre-built index items (used when fetched by parent, e.g., Header) */
  initialItems?: SearchIndexItem[];
  /** Visual variant tailored to placement */
  variant?: "hero" | "page" | "compact";
  /** Placeholder copy */
  placeholder?: string;
  /** Optional label above input */
  label?: string;
  /** Optional controlled/initial query */
  defaultValue?: string;
  /** Called whenever user types (useful for live grid filtering on /destinations or /same-tour) */
  onQueryChange?: (value: string) => void;
  /** Called after a successful navigation */
  onNavigate?: (href: string) => void;
  /** Sync latest items from /api/search-index on focus so newly added Admin pages appear immediately */
  syncLiveIndex?: boolean;
  /** Optional autoFocus for modal/drawer search */
  autoFocus?: boolean;
  className?: string;
}

export function LocationSearchBar({
  destinations = [],
  packages = [],
  initialItems,
  variant = "page",
  placeholder = "Search location (e.g. Jaipur, Delhi, Ranakpur...)",
  label,
  defaultValue = "",
  onQueryChange,
  onNavigate,
  syncLiveIndex = true,
  autoFocus = false,
  className,
}: LocationSearchBarProps) {
  const router = useRouter();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const baseItems = React.useMemo(
    () => initialItems ?? buildSearchIndex(destinations, packages),
    [initialItems, destinations, packages]
  );

  const [liveItems, setLiveItems] = React.useState<SearchIndexItem[] | null>(null);
  const items = liveItems ?? baseItems;

  const [query, setQuery] = React.useState(defaultValue);
  const [isOpen, setIsOpen] = React.useState(false);
  const [highlightedIdx, setHighlightedIdx] = React.useState(-1);
  const [warningState, setWarningState] = React.useState<
    Extract<LocationSearchResolution, { status: "spelling_mistake" | "not_found" }> | null
  >(null);
  const [emptyError, setEmptyError] = React.useState(false);
  const hasFetchedLiveRef = React.useRef(false);

  React.useEffect(() => {
    setQuery(defaultValue);
  }, [defaultValue]);

  const fetchLatestIndex = React.useCallback(async () => {
    if (!syncLiveIndex || hasFetchedLiveRef.current) return;
    hasFetchedLiveRef.current = true;
    try {
      const res = await fetch("/api/search-index", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.items) && data.items.length > 0) {
          setLiveItems(data.items);
        }
      }
    } catch {
      // Fallback silently to initial SSR items
      hasFetchedLiveRef.current = false;
    }
  }, [syncLiveIndex]);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setHighlightedIdx(-1);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const suggestions = React.useMemo(
    () => (query.trim() ? getLocationSuggestions(query, items, 3) : []),
    [query, items]
  );

  const navigateToItem = React.useCallback(
    (item: SearchIndexItem) => {
      setQuery(item.name);
      onQueryChange?.(item.name);
      setIsOpen(false);
      setWarningState(null);
      setEmptyError(false);
      setHighlightedIdx(-1);
      onNavigate?.(item.href);
      router.push(item.href);
    },
    [onNavigate, onQueryChange, router]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onQueryChange?.(val);
    setIsOpen(val.trim().length > 0);
    setHighlightedIdx(-1);
    setWarningState(null);
    setEmptyError(false);
  };

  const handleClear = () => {
    setQuery("");
    onQueryChange?.("");
    setIsOpen(false);
    setWarningState(null);
    setEmptyError(false);
    setHighlightedIdx(-1);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setEmptyError(true);
      setWarningState(null);
      setIsOpen(false);
      inputRef.current?.focus();
      return;
    }

    // Ensure freshest index if user submits before focusing or right after adding in Admin
    let searchPool = items;
    if (syncLiveIndex && !hasFetchedLiveRef.current) {
      hasFetchedLiveRef.current = true;
      try {
        const res = await fetch("/api/search-index", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.items) && data.items.length > 0) {
            searchPool = data.items;
            setLiveItems(data.items);
          }
        }
      } catch {
        // Ignore network failure, use SSR pool
      }
    }

    // If user highlighted a suggestion with arrow keys, navigate to it directly
    if (isOpen && highlightedIdx >= 0 && suggestions[highlightedIdx]) {
      navigateToItem(suggestions[highlightedIdx]);
      return;
    }

    const resolution = resolveLocationSearch(trimmed, searchPool);

    if (resolution.status === "match") {
      navigateToItem(resolution.item);
      return;
    }

    if (resolution.status === "spelling_mistake" || resolution.status === "not_found") {
      setWarningState(resolution);
      setEmptyError(false);
      setIsOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && query.trim() && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setIsOpen(true);
      return;
    }
    if (!isOpen || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setHighlightedIdx(-1);
    }
  };

  const isHero = variant === "hero";
  const isCompact = variant === "compact";

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <form
        onSubmit={handleSubmit}
        role="search"
        className={cn(
          "w-full transition-colors",
          isHero &&
            "rounded-2xl md:rounded-full border border-stone-200 bg-white p-3 sm:p-4 md:p-2.5 shadow-[0_8px_24px_rgba(11,31,59,0.10)]",
          variant === "page" &&
            "rounded-xl border border-stone-300 bg-white p-2 sm:p-2.5 shadow-[0_4px_12px_rgba(11,31,59,0.06)]",
          isCompact &&
            "rounded-xl border border-stone-300 bg-white p-1.5"
        )}
      >
        {label && (
          <label
            htmlFor={`loc-search-${variant}`}
            className="text-[10px] uppercase tracking-widest text-stone-700 font-bold mb-1.5 px-2 flex items-center gap-1.5"
          >
            <MapPin size={12} className="text-accent" />
            {label}
          </label>
        )}

        <div
          className={cn(
            "flex flex-col gap-2.5",
            !isCompact ? "sm:flex-row sm:items-center sm:gap-2" : "sm:flex-row sm:items-center sm:gap-2"
          )}
        >
          {/* Input Wrapper */}
          <div className="relative flex-1 flex items-center">
            <MapPin
              size={isHero ? 18 : 16}
              className="absolute left-3.5 text-accent pointer-events-none shrink-0"
            />
            <input
              ref={inputRef}
              id={`loc-search-${variant}`}
              type="text"
              role="combobox"
              aria-expanded={isOpen}
              aria-autocomplete="list"
              aria-controls={`loc-suggestions-${variant}`}
              autoComplete="off"
              autoFocus={autoFocus}
              placeholder={placeholder}
              value={query}
              onFocus={() => {
                if (query.trim()) {
                  setIsOpen(true);
                }
                fetchLatestIndex();
              }}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              className={cn(
                "no-focus-ring w-full bg-transparent border-0 text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-0",
                isHero
                  ? "pl-11 pr-9 py-2.5 md:py-3 text-sm md:text-base font-medium"
                  : isCompact
                  ? "pl-10 pr-8 py-2 text-xs sm:text-sm font-medium"
                  : "pl-10 pr-9 py-2.5 text-sm font-medium"
              )}
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="absolute right-2.5 p-1 rounded-full text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Search Submit Button (inline right on desktop, full-width bottom on mobile) */}
          <button
            type="submit"
            className={cn(
              "inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer shrink-0",
              "bg-[#0B1F3B] hover:bg-[#163660] text-white",
              isHero
                ? "w-full sm:w-auto px-7 py-3.5 md:px-9 md:py-3.5 rounded-xl md:rounded-full"
                : isCompact
                ? "w-full sm:w-auto px-4 py-2.5 rounded-lg"
                : "w-full sm:w-auto px-6 py-3 rounded-lg"
            )}
          >
            <Search size={15} />
            <span>Search</span>
          </button>
        </div>
      </form>

      {/* Live Autocomplete Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div
          id={`loc-suggestions-${variant}`}
          role="listbox"
          className="absolute left-0 right-0 mt-2 bg-white border border-stone-200 rounded-xl shadow-[0_8px_24px_rgba(11,31,59,0.14)] z-50 overflow-hidden max-h-80 overflow-y-auto"
        >
          <div className="px-3.5 py-2 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-600 flex items-center gap-1.5">
              <Compass size={12} className="text-accent" />
              {query.trim() ? "Matching Locations & Pages" : "Popular Locations"}
            </span>
            <span className="text-[10px] text-stone-500">Click to open</span>
          </div>

          <ul className="divide-y divide-stone-100">
            {suggestions.map((item, idx) => {
              const isHighlighted = idx === highlightedIdx;
              return (
                <li key={`${item.href}-${item.name}`}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isHighlighted}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      navigateToItem(item);
                    }}
                    onMouseEnter={() => setHighlightedIdx(idx)}
                    className={cn(
                      "w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer",
                      isHighlighted ? "bg-[#FAF9F6]" : "hover:bg-stone-50"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#0B1F3B]/5 text-[#0B1F3B] flex items-center justify-center shrink-0">
                        <MapPin size={15} className="text-accent" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-stone-900 truncate">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-stone-600 truncate">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-100 text-stone-700">
                        {item.type === "destination"
                          ? "Place"
                          : item.type === "package"
                          ? "Tour"
                          : "Page"}
                      </span>
                      <ArrowRight size={14} className="text-accent" />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Empty Query Validation Hint */}
      {emptyError && (
        <div
          role="alert"
          className="mt-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-left flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-amber-950 font-medium">
            <AlertTriangle size={16} className="text-amber-700 shrink-0" />
            <span>Kripya kisi location ya page ka naam likhein (jaise Jaipur, Delhi, Ranakpur).</span>
          </div>
          <button
            type="button"
            onClick={() => setEmptyError(false)}
            aria-label="Dismiss alert"
            className="text-amber-800 hover:text-amber-950 p-1 cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Spelling Mistake / Unknown Location Warning */}
      {warningState && (
        <div
          role="alert"
          className="mt-3 rounded-xl border border-amber-300 bg-[#FFFBF2] p-4 text-left space-y-3 shadow-[0_4px_12px_rgba(11,31,59,0.08)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                {warningState.status === "spelling_mistake" ? (
                  <>
                    <p className="text-xs sm:text-sm font-bold text-stone-900">
                      Spelling mistake lag rahi hai — &ldquo;{warningState.query}&rdquo; exact match nahi hua.
                    </p>
                    <p className="text-xs text-stone-700">
                      Kripya apni spelling sahi karein ya neeche diye sahi location par click karein:
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-xs sm:text-sm font-bold text-stone-900">
                      &ldquo;{warningState.query}&rdquo; naam ka koi page available nahi hai.
                    </p>
                    <p className="text-xs text-stone-700">
                      Kripya spelling check karein ya available locations mein se select karein:
                    </p>
                  </>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setWarningState(null)}
              aria-label="Dismiss warning"
              className="text-stone-500 hover:text-stone-900 p-1 cursor-pointer shrink-0"
            >
              <X size={15} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-0.5">
            {(warningState.status === "spelling_mistake"
              ? warningState.suggestions
              : warningState.popularLocations
            ).map((item) => (
              <button
                key={`${item.href}-${item.name}`}
                type="button"
                onClick={() => navigateToItem(item)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:border-[#0B1F3B] hover:bg-[#0B1F3B] hover:text-white text-stone-900 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Sparkles size={12} className="text-accent" />
                <span>{item.name}</span>
                <ArrowRight size={12} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
