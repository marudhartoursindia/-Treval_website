"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, X, ArrowRight, AlertTriangle, Sparkles, Compass } from "lucide-react";
import {
  buildSearchIndex,
  getLocationSuggestions,
  resolveLocationSearch,
  type SearchIndexItem,
  type LocationSearchResolution,
} from "@/lib/searchLocations";
import { cn } from "@/lib/utils";

interface NavbarSearchProps {
  initialItems?: SearchIndexItem[];
}

export function NavbarSearch({ initialItems }: NavbarSearchProps) {
  const router = useRouter();
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const leaveTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasFetchedLiveRef = React.useRef(false);

  const baseItems = React.useMemo(
    () => initialItems ?? buildSearchIndex([], []),
    [initialItems]
  );
  const [liveItems, setLiveItems] = React.useState<SearchIndexItem[] | null>(null);
  const items = liveItems ?? baseItems;

  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [warningState, setWarningState] = React.useState<
    Extract<LocationSearchResolution, { status: "spelling_mistake" | "not_found" }> | null
  >(null);

  const isExpanded = isHovered || isFocused || Boolean(query.trim()) || Boolean(warningState);

  const fetchLatestIndex = React.useCallback(async () => {
    if (hasFetchedLiveRef.current) return;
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
      hasFetchedLiveRef.current = false;
    }
  }, []);

  React.useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsHovered(false);
        setIsFocused(false);
        setWarningState(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const suggestions = React.useMemo(
    () => getLocationSuggestions(query, items, 6),
    [query, items]
  );

  const navigateToItem = (item: SearchIndexItem) => {
    setQuery("");
    setWarningState(null);
    setIsHovered(false);
    setIsFocused(false);
    inputRef.current?.blur();
    router.push(item.href);
  };

  const handleMouseEnter = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setIsHovered(true);
    fetchLatestIndex();
  };

  const handleMouseLeave = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 220);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    let searchPool = items;
    if (!hasFetchedLiveRef.current) {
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
        // fallback silently
      }
    }

    const resolution = resolveLocationSearch(trimmed, searchPool);
    if (resolution.status === "match") {
      navigateToItem(resolution.item);
      return;
    }
    if (resolution.status === "spelling_mistake" || resolution.status === "not_found") {
      setWarningState(resolution);
    }
  };

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center"
    >
      {/* Silky Smooth Expanding Hover-Slide Search Bar */}
      <form
        onSubmit={handleSubmit}
        role="search"
        className={cn(
          "flex items-center h-10 overflow-hidden rounded-full border",
          "transition-[width,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isExpanded
            ? "w-72 xl:w-80 bg-white border-stone-300 pr-1.5 shadow-sm"
            : "w-10 bg-stone-50 border-stone-200 hover:border-[#0B1F3B] cursor-pointer"
        )}
        onClick={() => {
          if (!isExpanded) {
            setIsFocused(true);
            fetchLatestIndex();
            setTimeout(() => inputRef.current?.focus(), 120);
          }
        }}
      >
        {/* Fixed-size icon anchor prevents any icon jump */}
        <span className="w-10 h-10 flex items-center justify-center shrink-0">
          <Search
            size={16}
            className={cn(
              "transition-colors duration-300",
              isExpanded ? "text-accent" : "text-[#0B1F3B]"
            )}
          />
        </span>

        {/* Smoothly revealed input + clear + Go button */}
        <div
          className={cn(
            "flex items-center flex-1 min-w-0 gap-1",
            "transition-opacity duration-300 ease-out motion-reduce:transition-none",
            isExpanded ? "opacity-100 delay-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          )}
        >
          <input
            ref={inputRef}
            type="text"
            tabIndex={isExpanded ? 0 : -1}
            value={query}
            onFocus={() => {
              setIsFocused(true);
              fetchLatestIndex();
            }}
            onBlur={() => {
              setTimeout(() => setIsFocused(false), 150);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setWarningState(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setQuery("");
                setWarningState(null);
                setIsHovered(false);
                setIsFocused(false);
                inputRef.current?.blur();
              }
            }}
            placeholder="Search location..."
            aria-label="Search location"
            className="no-focus-ring flex-1 min-w-0 bg-transparent border-0 text-xs font-medium text-stone-900 placeholder:text-stone-500 py-1 pr-1"
          />

          {query && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQuery("");
                setWarningState(null);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="p-1 rounded-full text-stone-400 hover:text-stone-800 transition-colors cursor-pointer shrink-0"
            >
              <X size={13} />
            </button>
          )}

          <button
            type="submit"
            tabIndex={isExpanded ? 0 : -1}
            className="bg-[#0B1F3B] hover:bg-[#163660] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors cursor-pointer shrink-0"
          >
            Go
          </button>
        </div>
      </form>

      {/* Smooth Fade + Slide Options Dropdown Below Search Bar */}
      <div
        aria-hidden={!isExpanded}
        className={cn(
          "absolute right-0 top-full pt-2 w-72 xl:w-80 z-50",
          "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isExpanded
            ? "opacity-100 translate-y-0 visible pointer-events-auto"
            : "opacity-0 -translate-y-2 invisible pointer-events-none"
        )}
      >
        <div className="bg-white border border-stone-200 rounded-xl shadow-[0_10px_30px_rgba(11,31,59,0.14)] overflow-hidden">
          {warningState ? (
            <div className="p-3.5 bg-[#FFFBF2] space-y-2.5">
              <div className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-700 shrink-0 mt-0.5" />
                <p className="text-xs font-semibold text-stone-900">
                  {warningState.status === "spelling_mistake"
                    ? `Spelling mistake: "${warningState.query}" — sahi location chunein:`
                    : `"${warningState.query}" page available nahi hai.`}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(warningState.status === "spelling_mistake"
                  ? warningState.suggestions
                  : warningState.popularLocations
                ).map((item) => (
                  <button
                    key={`${item.href}-${item.name}`}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      navigateToItem(item);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-stone-300 bg-white hover:bg-[#0B1F3B] hover:text-white text-stone-900 text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    <Sparkles size={11} className="text-accent" />
                    <span>{item.name}</span>
                    <ArrowRight size={11} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="px-3.5 py-2 bg-stone-50 border-b border-stone-100 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-600 flex items-center gap-1.5">
                  <Compass size={12} className="text-accent" />
                  {query.trim() ? "Matching Options" : "Available Locations"}
                </span>
                <span className="text-[10px] text-stone-500">Click to open</span>
              </div>
              <ul className="max-h-72 overflow-y-auto divide-y divide-stone-100">
                {suggestions.length > 0 ? (
                  suggestions.map((item) => (
                    <li key={`${item.href}-${item.name}`}>
                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          navigateToItem(item);
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-[#FAF9F6] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <MapPin size={14} className="text-accent shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-stone-900 truncate">
                              {item.label}
                            </p>
                            <p className="text-[10px] text-stone-500 truncate">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowRight size={13} className="text-stone-400 shrink-0" />
                      </button>
                    </li>
                  ))
                ) : (
                  <li className="px-3.5 py-4 text-xs text-stone-500 text-center">
                    Press Enter or Go to check spelling
                  </li>
                )}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
