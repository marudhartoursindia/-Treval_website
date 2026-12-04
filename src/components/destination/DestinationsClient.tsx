"use client";

import * as React from "react";
import type { Destination, TravelPackage } from "@/lib/api";
import { normalizeSearchText } from "@/lib/searchLocations";
import { DestinationCard } from "./DestinationCard";
import { LocationSearchBar } from "../search/LocationSearchBar";

interface DestinationsClientProps {
  destinations: Destination[];
  packages: TravelPackage[];
}

export function DestinationsClient({ destinations, packages }: DestinationsClientProps) {
  const [filterQuery, setFilterQuery] = React.useState("");

  const filteredDestinations = React.useMemo(() => {
    const q = normalizeSearchText(filterQuery);
    if (!q) return destinations;

    return destinations.filter((dest) => {
      const haystack = normalizeSearchText(
        [
          dest.title?.rendered || "",
          dest.slug.replace(/-/g, " "),
          dest.excerpt?.rendered || "",
          ...(dest.meta?.popular_attractions || []),
        ].join(" ")
      );
      return haystack.includes(q);
    });
  }, [destinations, filterQuery]);

  return (
    <div className="space-y-10">
      {/* Location Search Bar with Search Button & Spelling Warning */}
      <div className="max-w-2xl">
        <LocationSearchBar
          destinations={destinations}
          packages={packages}
          variant="page"
          label="Find a Destination"
          placeholder="Type location name (e.g. Jaipur, Delhi, Ranakpur, Udaipur...)"
          onQueryChange={setFilterQuery}
          syncLiveIndex={true}
        />
      </div>

      {/* Destinations Grid */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-10 text-center space-y-3">
          <p className="font-playfair text-xl font-bold text-stone-900">
            No matching destinations found for &ldquo;{filterQuery}&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
            Click the <strong>Search</strong> button above to check spelling suggestions, or clear the box to view all destinations.
          </p>
          <button
            type="button"
            onClick={() => setFilterQuery("")}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0B1F3B] hover:bg-[#163660] text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
          >
            Show All Destinations
          </button>
        </div>
      )}
    </div>
  );
}
