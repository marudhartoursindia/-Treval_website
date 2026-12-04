"use client";

import * as React from "react";
import type { Destination, TravelPackage } from "@/lib/api";
import { LocationSearchBar } from "../search/LocationSearchBar";

interface HeroSearchProps {
  destinations: Destination[];
  packages?: TravelPackage[];
}

export function HeroSearch({ destinations, packages = [] }: HeroSearchProps) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <LocationSearchBar
        destinations={destinations}
        packages={packages}
        variant="hero"
        placeholder="Search location (e.g. Jaipur, Delhi, Ranakpur, Udaipur...)"
        syncLiveIndex={true}
      />
    </div>
  );
}
