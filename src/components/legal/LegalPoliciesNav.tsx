"use client";

import * as React from "react";
import { ArrowUp, ChevronDown, FileText, ShieldCheck } from "lucide-react";
import type { PolicySubSection } from "@/data/legalPolicies";

interface LegalPoliciesNavProps {
  privacySections: PolicySubSection[];
  termsSections: PolicySubSection[];
}

export function LegalPoliciesSidebar({
  privacySections,
  termsSections,
}: LegalPoliciesNavProps) {
  const [activeId, setActiveId] = React.useState<string>("privacy-policy");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const allIds = [
      "privacy-policy",
      ...privacySections.map((s) => s.id),
      "terms-and-conditions",
      ...termsSections.map((s) => s.id),
    ];

    const elements = allIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-110px 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [privacySections, termsSections]);

  const handleJump = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile / Tablet Quick-Jump Controls */}
      <div className="lg:hidden mb-8 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="#privacy-policy"
            onClick={() => handleJump("privacy-policy")}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-xs font-bold uppercase tracking-wider transition-colors ${
              activeId === "privacy-policy" || activeId.startsWith("pp-")
                ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                : "bg-[var(--card-bg)] text-[var(--color-primary)] border-[var(--border-color)] hover:border-accent"
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Privacy Policy</span>
          </a>
          <a
            href="#terms-and-conditions"
            onClick={() => handleJump("terms-and-conditions")}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-xs font-bold uppercase tracking-wider transition-colors ${
              activeId === "terms-and-conditions" || activeId.startsWith("tc-")
                ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                : "bg-[var(--card-bg)] text-[var(--color-primary)] border-[var(--border-color)] hover:border-accent"
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Terms &amp; Conditions</span>
          </a>
        </div>

        <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            className="w-full flex items-center justify-between px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] cursor-pointer"
          >
            <span>Table of Contents (36 Clauses)</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                mobileOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {mobileOpen && (
            <div className="px-4 pb-4 pt-1 border-t border-[var(--border-color)] max-h-72 overflow-y-auto space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-accent mb-2">
                  Part I — Privacy Policy
                </p>
                <ul className="space-y-1.5 text-xs">
                  {privacySections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={() => handleJump(sec.id)}
                        className="block py-1 text-stone-700 hover:text-accent transition-colors"
                      >
                        <span className="font-semibold text-[var(--color-primary)] mr-1.5">
                          {sec.number}
                        </span>
                        {sec.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-accent mb-2">
                  Part II — Terms &amp; Conditions
                </p>
                <ul className="space-y-1.5 text-xs">
                  {termsSections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={() => handleJump(sec.id)}
                        className="block py-1 text-stone-700 hover:text-accent transition-colors"
                      >
                        <span className="font-semibold text-[var(--color-primary)] mr-1.5">
                          {sec.number}
                        </span>
                        {sec.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Desktop Sticky Table of Contents */}
      <aside
        aria-label="Legal Policies Table of Contents"
        className="hidden lg:block lg:col-span-4 xl:col-span-3"
      >
        <div className="sticky top-28 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl p-5 max-h-[calc(100vh-8.5rem)] flex flex-col">
          <div className="pb-3 mb-3 border-b border-[var(--border-color)] flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              On This Page
            </span>
            <a
              href="#legal-top"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
            >
              <ArrowUp className="w-3 h-3" />
              Top
            </a>
          </div>

          <nav className="overflow-y-auto pr-1 space-y-5 text-xs">
            <div>
              <a
                href="#privacy-policy"
                onClick={() => setActiveId("privacy-policy")}
                className={`flex items-center gap-2 font-bold uppercase tracking-wider py-1.5 transition-colors ${
                  activeId === "privacy-policy" || activeId.startsWith("pp-")
                    ? "text-accent"
                    : "text-[var(--color-primary)] hover:text-accent"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Privacy Policy</span>
              </a>
              <ul className="mt-1.5 space-y-1">
                {privacySections.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={() => setActiveId(sec.id)}
                        className={`block rounded-lg px-2.5 py-1.5 leading-snug transition-colors ${
                          isActive
                            ? "bg-[var(--color-primary)] text-white font-semibold"
                            : "text-stone-700 hover:bg-stone-100 hover:text-[var(--color-primary)]"
                        }`}
                      >
                        <span className="opacity-75 mr-1.5">{sec.number}</span>
                        {sec.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-3 border-t border-[var(--border-color)]">
              <a
                href="#terms-and-conditions"
                onClick={() => setActiveId("terms-and-conditions")}
                className={`flex items-center gap-2 font-bold uppercase tracking-wider py-1.5 transition-colors ${
                  activeId === "terms-and-conditions" || activeId.startsWith("tc-")
                    ? "text-accent"
                    : "text-[var(--color-primary)] hover:text-accent"
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>Terms &amp; Conditions</span>
              </a>
              <ul className="mt-1.5 space-y-1">
                {termsSections.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={() => setActiveId(sec.id)}
                        className={`block rounded-lg px-2.5 py-1.5 leading-snug transition-colors ${
                          isActive
                            ? "bg-[var(--color-primary)] text-white font-semibold"
                            : "text-stone-700 hover:bg-stone-100 hover:text-[var(--color-primary)]"
                        }`}
                      >
                        <span className="opacity-75 mr-1.5">{sec.number}</span>
                        {sec.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}

export function BackToTopBar() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div className="pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-xs text-stone-600">
        Need help clarifying a policy before confirming your trip? Contact{" "}
        <a
          href="mailto:info@marudhartoursindia.com"
          className="font-semibold text-[var(--color-primary)] underline underline-offset-2 hover:text-accent"
        >
          info@marudhartoursindia.com
        </a>
        .
      </p>
      <button
        type="button"
        onClick={scrollToTop}
        className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors cursor-pointer shrink-0"
      >
        <ArrowUp className="w-3.5 h-3.5" />
        <span>Back to Top</span>
      </button>
    </div>
  );
}
