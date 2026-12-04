"use client";

import Link from "next/link";
import Image from "next/image";
import { Building2, Car, Eye, CheckCircle2 } from "lucide-react";
import { TravelPackage } from "@/lib/api";
import { Card, CardContent } from "../ui/Card";

interface PackageCardProps {
  pkg: TravelPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const { duration, highlights } = pkg.meta;
  const categories = pkg.categories_names || [];

  const isSameDayTour = pkg.slug.startsWith("same-day-");
  const detailUrl = isSameDayTour
    ? `/same-tour/${pkg.slug}`
    : `/packages/${pkg.slug}`;

  return (
    <Card className="group h-full flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Image & Badge overlay */}
      <div className="relative h-64 w-full overflow-hidden bg-stone-100">
        {pkg.featured_media_url ? (
          <Image
            src={pkg.featured_media_url}
            alt={pkg.title.rendered}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={false}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-stone-200 text-primary/45 text-sm uppercase tracking-widest">
            Bespoke Voyage
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
        
        {/* Floating Duration Badge on top-right */}
        <div className="absolute top-4 right-4 bg-accent text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full shadow-md tracking-wider z-10">
          {duration}
        </div>
      </div>

      {/* Modern Card Body */}
      <CardContent className="flex-grow flex flex-col p-6 space-y-4">
        {/* Category tags */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {categories.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="bg-primary/10 text-primary text-[8px] uppercase tracking-wider px-2 py-0.5 font-bold rounded"
              >
                {cat}
              </span>
            ))}
          </div>
        )}

        <h3 className="font-modern-serif text-lg md:text-xl font-bold text-stone-800 group-hover:text-primary transition-colors leading-tight">
          <Link href={detailUrl}>{pkg.title.rendered}</Link>
        </h3>

        {/* Inclusion icons overlay */}
        <div className="flex items-center space-x-4 border-y border-stone-100 py-3 text-stone-500 text-[10px] uppercase tracking-wider font-semibold">
          <span className="flex items-center space-x-1.5">
            <Building2 size={12} className="text-accent" />
            <span>Hotels</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Car size={12} className="text-accent" />
            <span>Transfer</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Eye size={12} className="text-accent" />
            <span>Tour</span>
          </span>
        </div>

        {/* Excerpt */}
        <p className="text-xs text-stone-500 font-light leading-relaxed line-clamp-2">
          {pkg.excerpt.rendered.replace(/<[^>]*>/g, "")}
        </p>

        {/* Highlights bullets */}
        {highlights.length > 0 && (
          <div className="space-y-1.5 pt-1">
            {highlights.slice(0, 2).map((hl, i) => (
              <div key={i} className="flex items-start space-x-2 text-[11px] text-stone-600 font-light">
                <CheckCircle2 size={12} className="text-primary shrink-0 mt-0.5" />
                <span className="line-clamp-1">{hl}</span>
              </div>
            ))}
          </div>
        )}

        {/* Modern Buttons Bar */}
        <div className="flex items-center justify-between gap-3 pt-4 mt-auto border-t border-stone-100">
          <Link href={detailUrl} className="flex-1">
            <span className="w-full text-center block text-[11px] uppercase tracking-widest text-primary font-bold py-2.5 transition-colors border border-primary/20 hover:bg-primary/5 cursor-pointer rounded-lg">
              Details
            </span>
          </Link>
          <Link href={`${detailUrl}#booking-form`} className="flex-1">
            <span className="w-full text-center block bg-accent hover:bg-accent-hover text-white text-[11px] uppercase tracking-widest font-extrabold py-2.5 transition-colors cursor-pointer rounded-lg shadow-sm">
              Enquire
            </span>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
