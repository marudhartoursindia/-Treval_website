import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUp, FileText, Mail, MapPin, Phone, Scale, ShieldCheck } from "lucide-react";
import {
  LEGAL_EFFECTIVE_DATE,
  PRIVACY_POLICY_SECTIONS,
  TERMS_AND_CONDITIONS_SECTIONS,
  type PolicySubSection,
} from "@/data/legalPolicies";
import { BackToTopBar, LegalPoliciesSidebar } from "@/components/legal/LegalPoliciesNav";
import { getBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms and Conditions",
  description:
    "Official Privacy Policy and Terms & Conditions of Marudhar Tours India. Transparent travel booking, payment, cancellation, refund, and DPDP Act data protection policies for Rajasthan & India tours.",
  alternates: {
    canonical: "/legal-policies",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy & Terms and Conditions | Marudhar Tours India",
    description:
      "Read Marudhar Tours India's official Privacy Policy (DPDP Act, 2023 & IT Act, 2000) and Travel Booking Terms & Conditions (Consumer Protection Act, 2019).",
    url: "/legal-policies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy & Terms and Conditions | Marudhar Tours India",
    description:
      "Official Privacy Policy and Terms & Conditions for private Rajasthan & India tour bookings with Marudhar Tours India.",
  },
};

function PolicyArticle({ section }: { section: PolicySubSection }) {
  return (
    <article
      id={section.id}
      className="scroll-mt-28 py-7 first:pt-0 last:pb-0 border-b border-[var(--border-color)] last:border-b-0 space-y-3.5"
    >
      <h3 className="font-playfair text-lg md:text-xl font-bold text-[var(--color-primary)] leading-snug">
        <span className="text-accent mr-2 font-sans text-sm md:text-base font-extrabold">
          {section.number}
        </span>
        {section.title}
      </h3>

      <div className="space-y-3 max-w-[74ch]">
        {section.paragraphs.map((para, idx) => (
          <p
            key={idx}
            className="text-sm md:text-[15px] text-stone-700 leading-relaxed"
          >
            {para}
          </p>
        ))}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="space-y-2.5 pt-1">
            {section.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm md:text-[15px] text-stone-700 leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                />
                <span>
                  {bullet.label ? (
                    <>
                      <strong className="font-semibold text-[var(--color-primary)]">
                        {bullet.label}:{" "}
                      </strong>
                      {bullet.text}
                    </>
                  ) : (
                    bullet.text
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}

        {section.note && (
          <p className="text-xs md:text-sm text-stone-700 bg-stone-50 border border-[var(--border-color)] rounded-xl px-4 py-3 leading-relaxed">
            <strong className="font-semibold text-[var(--color-primary)]">Note: </strong>
            {section.note}
          </p>
        )}
      </div>
    </article>
  );
}

export default function LegalPoliciesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Legal Policies", path: "/legal-policies" },
  ]);

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy & Terms and Conditions | Marudhar Tours India",
    url: `${SITE_URL}/legal-policies`,
    description:
      "Official Privacy Policy and Terms & Conditions governing tour packages, bookings, payments, cancellations, refunds, and data protection for Marudhar Tours India.",
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#agency`,
    },
  };

  return (
    <div id="legal-top" className="min-h-screen bg-[var(--background)] text-stone-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      {/* ── Page Header Banner ── */}
      <section className="bg-[var(--card-bg)] border-b border-[var(--border-color)] py-12 md:py-16 px-6">
        <div className="max-w-[1400px] mx-auto space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Official Travel Agency Policies
            </p>
            <h1 className="font-playfair text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold text-[var(--color-primary)] leading-tight text-balance">
              Privacy Policy &amp; Terms and Conditions
            </h1>
            <p className="text-sm md:text-base text-stone-700 leading-relaxed max-w-[68ch]">
              Clear, transparent policies governing your personal information, bespoke tour
              enquiries, hotel and chauffeur bookings, advance payments, cancellations, and
              consumer protections with Marudhar Tours India.
            </p>
          </div>

          {/* Quick Jump + Metadata Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-4 border-t border-[var(--border-color)]">
            <div className="flex flex-wrap items-center gap-3 text-xs text-stone-700">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-50 border border-[var(--border-color)] font-medium">
                <Scale className="w-3.5 h-3.5 text-accent" />
                Last Updated: <strong className="text-[var(--color-primary)]">{LEGAL_EFFECTIVE_DATE}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-50 border border-[var(--border-color)] font-medium">
                Jurisdiction: <strong className="text-[var(--color-primary)]">Jaipur, Rajasthan, India</strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#privacy-policy"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Jump to Privacy Policy</span>
              </a>
              <a
                href="#terms-and-conditions"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--card-bg)] hover:bg-stone-50 text-[var(--color-primary)] border border-[var(--color-primary)]/30 hover:border-accent text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <FileText className="w-4 h-4 text-accent" />
                <span>Jump to Terms &amp; Conditions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content & Sticky TOC Layout ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 xl:gap-10 items-start">
          <LegalPoliciesSidebar
            privacySections={PRIVACY_POLICY_SECTIONS}
            termsSections={TERMS_AND_CONDITIONS_SECTIONS}
          />

          <div className="lg:col-span-8 xl:col-span-9 space-y-10 min-w-0">
            {/* Indian Statutory Framework Summary */}
            <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl p-6 md:p-7 space-y-3">
              <h2 className="font-playfair text-lg font-bold text-[var(--color-primary)]">
                Applicable Indian Regulatory Alignment &amp; Owner Placeholders Notice
              </h2>
              <p className="text-xs md:text-sm text-stone-700 leading-relaxed max-w-[74ch]">
                These policies are structured for an Indian travel agency and tour operator in
                alignment with the{" "}
                <strong className="text-[var(--color-primary)]">
                  Digital Personal Data Protection Act, 2023
                </strong>{" "}
                (and notified DPDP Rules), the{" "}
                <strong className="text-[var(--color-primary)]">
                  Information Technology Act, 2000
                </strong>{" "}
                (including SPDI Rules, 2011), and the{" "}
                <strong className="text-[var(--color-primary)]">
                  Consumer Protection Act, 2019
                </strong>{" "}
                (including Consumer Protection (E-Commerce) Rules, 2020). Bracketed fields such
                as <code className="text-xs bg-stone-100 px-1.5 py-0.5 rounded">[Insert ...]</code>{" "}
                indicate business-specific figures (such as custom deposit percentages,
                cancellation slabs, GST/registration number, and designated officer name) that are
                confirmed directly on your official Booking Quotation or Confirmation Voucher.
              </p>
            </div>

            {/* ── PART I: PRIVACY POLICY ── */}
            <section
              id="privacy-policy"
              aria-labelledby="privacy-policy-heading"
              className="scroll-mt-28 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 md:p-10 space-y-6"
            >
              <div className="pb-6 border-b border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent">
                    <ShieldCheck className="w-4 h-4" />
                    Part I — Data Protection &amp; Privacy
                  </span>
                  <h2
                    id="privacy-policy-heading"
                    className="font-playfair text-2xl md:text-3xl font-bold text-[var(--color-primary)]"
                  >
                    Privacy Policy
                  </h2>
                </div>
                <a
                  href="#legal-top"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-accent transition-colors w-fit"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  Back to Top
                </a>
              </div>

              <div>
                {PRIVACY_POLICY_SECTIONS.map((section) => (
                  <PolicyArticle key={section.id} section={section} />
                ))}
              </div>
            </section>

            {/* ── PART II: TERMS & CONDITIONS ── */}
            <section
              id="terms-and-conditions"
              aria-labelledby="terms-and-conditions-heading"
              className="scroll-mt-28 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 md:p-10 space-y-6"
            >
              <div className="pb-6 border-b border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent">
                    <FileText className="w-4 h-4" />
                    Part II — Travel Bookings &amp; Service Terms
                  </span>
                  <h2
                    id="terms-and-conditions-heading"
                    className="font-playfair text-2xl md:text-3xl font-bold text-[var(--color-primary)]"
                  >
                    Terms &amp; Conditions
                  </h2>
                </div>
                <a
                  href="#legal-top"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-accent transition-colors w-fit"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  Back to Top
                </a>
              </div>

              <div>
                {TERMS_AND_CONDITIONS_SECTIONS.map((section) => (
                  <PolicyArticle key={section.id} section={section} />
                ))}
              </div>

              <BackToTopBar />
            </section>

            {/* ── Direct Office Contact Card ── */}
            <section
              aria-label="Legal & Travel Support Contact Details"
              className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-playfair text-xl font-bold text-[var(--color-primary)]">
                    Questions About Bookings, Cancellations, or Privacy?
                  </h2>
                  <p className="text-sm text-stone-700 mt-1">
                    Our Jaipur travel desk responds to booking and grievance enquiries every day from
                    09:00 AM to 08:00 PM IST.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors shrink-0 w-fit"
                >
                  Contact Support
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-[var(--border-color)] text-xs sm:text-sm text-stone-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    P.No.2, Kamal Gatta Colony, Talkatora Road, Jaipur, Rajasthan – 302002, India
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <a
                    href="tel:+919509599502"
                    className="font-semibold text-[var(--color-primary)] hover:text-accent transition-colors"
                  >
                    +91 95095 99502
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <a
                    href="mailto:info@marudhartoursindia.com"
                    className="font-semibold text-[var(--color-primary)] hover:text-accent transition-colors break-all"
                  >
                    info@marudhartoursindia.com
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
