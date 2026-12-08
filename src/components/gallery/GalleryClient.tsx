"use client";

import * as React from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Play } from "lucide-react";
import { GalleryItem } from "@/lib/api";
import { isVideoUrl } from "@/lib/mediaUtils";

interface GalleryClientProps {
  initialItems: GalleryItem[];
}

const CATEGORIES = ["All", "Destinations", "Tours", "Transport", "Hotels", "Videos"];

export default function GalleryClient({ initialItems }: GalleryClientProps) {
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const filteredItems = React.useMemo(() => {
    if (activeCategory === "All") return initialItems;
    if (activeCategory === "Videos") {
      return initialItems.filter(
        (item) =>
          item.category?.toLowerCase() === "videos" || isVideoUrl(item.image_url)
      );
    }
    return initialItems.filter(
      (item) => item.category?.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory, initialItems]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  // Keyboard navigation for Lightbox
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  return (
    <div className="max-w-[1600px] mx-auto w-full px-6 py-12 space-y-12">
      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setLightboxIndex(null);
            }}
            className={`px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
              activeCategory === cat
                ? "bg-accent border-accent text-white"
                : "border-stone-200 hover:border-accent text-stone-600 hover:text-stone-900 bg-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-stone-200 bg-white space-y-4">
          <ImageIcon className="mx-auto text-stone-300 w-12 h-12" />
          <p className="text-sm font-light text-stone-500">No images found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => setLightboxIndex(index)}
              className="group relative cursor-pointer overflow-hidden border border-stone-200 bg-white aspect-[4/3] transition-all duration-500 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1"
            >
              <div className="relative w-full h-full overflow-hidden">
                {isVideoUrl(item.image_url) ? (
                  <>
                    <video
                      src={item.image_url}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 bg-stone-900"
                    />
                    <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center border border-white/30">
                      <Play size={15} className="ml-0.5" />
                    </span>
                  </>
                ) : (
                  <img
                    src={item.image_url}
                    alt={item.title || "Gallery image"}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                )}
              </div>
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-stone-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[9px] uppercase tracking-widest text-accent font-semibold mb-1">
                  {item.category}
                </span>
                <h3 className="font-playfair text-lg text-white font-semibold line-clamp-2">
                  {item.title || "Untitled"}
                </h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Overlay */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-white hover:text-accent transition-colors p-2"
          >
            <X size={28} />
          </button>

          {/* Navigation - Prev */}
          <button
            onClick={handlePrev}
            className="absolute left-6 text-white hover:text-accent transition-colors p-3 bg-stone-900/50 rounded-full border border-stone-800"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Media Container */}
          <div
            className="relative max-w-5xl max-h-[80vh] w-full h-full flex flex-col items-center justify-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            {isVideoUrl(filteredItems[lightboxIndex].image_url) ? (
              <video
                src={filteredItems[lightboxIndex].image_url}
                controls
                autoPlay
                playsInline
                className="max-w-full max-h-[72vh] shadow-2xl border border-stone-800 bg-black"
              />
            ) : (
              <img
                src={filteredItems[lightboxIndex].image_url}
                alt={filteredItems[lightboxIndex].title || "Lightbox image"}
                className="max-w-full max-h-[72vh] object-contain shadow-2xl border border-stone-800"
              />
            )}
            <div className="text-center text-white space-y-1 px-4">
              <span className="text-[9px] uppercase tracking-widest text-accent font-bold">
                {filteredItems[lightboxIndex].category}
              </span>
              <h3 className="font-playfair text-xl font-medium">
                {filteredItems[lightboxIndex].title || "Untitled"}
              </h3>
            </div>
          </div>

          {/* Navigation - Next */}
          <button
            onClick={handleNext}
            className="absolute right-6 text-white hover:text-accent transition-colors p-3 bg-stone-900/50 rounded-full border border-stone-800"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
