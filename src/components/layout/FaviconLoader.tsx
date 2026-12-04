"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

const ANIMATION_DURATION_MS = 950;
const FRAME_INTERVAL_MS = 50; // ~20fps keeps Chrome tab updates crisp without throttling

export function FaviconLoader() {
  const pathname = usePathname();
  const originalIconsRef = React.useRef<Map<HTMLLinkElement, { href: string; type: string; sizes: string }>>(
    new Map()
  );
  const brandImgRef = React.useRef<HTMLImageElement | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    // Respect user reduced-motion preference
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Snapshot original icon links once on initial mount
    const iconLinks = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="shortcut icon"]')
    );
    if (iconLinks.length === 0) {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.href = "/favicon-32x32.png";
      document.head.appendChild(link);
      iconLinks.push(link);
    }

    for (const link of iconLinks) {
      if (!originalIconsRef.current.has(link)) {
        originalIconsRef.current.set(link, {
          href: link.getAttribute("href") || "/favicon-32x32.png",
          type: link.getAttribute("type") || "",
          sizes: link.getAttribute("sizes") || "",
        });
      }
    }

    const restoreOriginals = () => {
      for (const [link, orig] of originalIconsRef.current.entries()) {
        link.href = orig.href;
        if (orig.type) link.type = orig.type;
        else link.removeAttribute("type");
        if (orig.sizes) link.setAttribute("sizes", orig.sizes);
        else link.removeAttribute("sizes");
      }
    };

    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let cancelled = false;
    const startTime = performance.now();
    let lastDrawTime = 0;

    const applyDataUrl = (dataUrl: string) => {
      for (const link of originalIconsRef.current.keys()) {
        link.type = "image/png";
        link.setAttribute("sizes", "64x64");
        link.href = dataUrl;
      }
    };

    const drawFrame = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;

      if (elapsed >= ANIMATION_DURATION_MS) {
        restoreOriginals();
        return;
      }

      if (now - lastDrawTime >= FRAME_INTERVAL_MS) {
        lastDrawTime = now;
        const progress = elapsed / ANIMATION_DURATION_MS;
        const angle = progress * Math.PI * 3.5; // ~1.75 smooth rotations

        ctx.clearRect(0, 0, 64, 64);

        // Draw brand icon centered inside ring
        const img = brandImgRef.current;
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(32, 32, 20, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(img, 12, 12, 40, 40);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(32, 32, 18, 0, Math.PI * 2);
          ctx.fillStyle = "#0B1F3B";
          ctx.fill();
        }

        // Subtle navy base track
        ctx.beginPath();
        ctx.arc(32, 32, 27, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(11, 31, 59, 0.22)";
        ctx.lineWidth = 6;
        ctx.stroke();

        // Spinning brand gold loading arc
        ctx.beginPath();
        ctx.arc(32, 32, 27, angle, angle + Math.PI * 1.15);
        ctx.strokeStyle = "#C59B27";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.stroke();

        applyDataUrl(canvas.toDataURL("image/png"));
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    // Load brand icon once and cache in ref
    if (!brandImgRef.current) {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = "/android-chrome-192x192.png";
      brandImgRef.current = img;
    }

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      restoreOriginals();
    };
  }, [pathname]);

  return null;
}
