import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Calendar, Hotel, Car, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { getTravelPackageBySlug, getTravelPackages } from "@/lib/api";
import { getTripSchema, getFAQPageSchema, getBreadcrumbSchema, stripHtml, toAbsoluteUrl } from "@/lib/seo";
import { PackageGallery } from "@/components/package/PackageGallery";
import { InquiryForm } from "@/components/package/InquiryForm";
import { PackageCard } from "@/components/package/PackageCard";
import { Accordion } from "@/components/ui/Accordion";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate Dynamic SEO tags
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getTravelPackageBySlug(slug);
  if (!pkg) return {};

  const title = pkg.meta.seo_title || pkg.title.rendered;
  const description = pkg.meta.seo_description || stripHtml(pkg.excerpt.rendered);
  const ogImage = pkg.featured_media_url ? toAbsoluteUrl(pkg.featured_media_url) : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `/same-tour/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/same-tour/${slug}`,
      images: ogImage ? [{ url: ogImage, alt: pkg.title.rendered }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function SameTourDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = await getTravelPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  // Fetch all same day packages to recommend related ones
  const allPackages = await getTravelPackages();
  const relatedPackages = allPackages
    .filter((p) => {
      const cats = Array.isArray(p.categories_names) ? p.categories_names : [];
      return p.slug !== slug && cats.includes("Same Day Tour");
    })
    .slice(0, 2);

  const itineraryItems = pkg.meta.day_wise_itinerary.map((day) => ({
    title: `Day ${day.day}: ${day.title}`,
    content: day.description,
  }));

  const pkgFaqs = pkg.meta.faq.map((faq) => ({
    title: faq.question,
    content: faq.answer,
  }));

  // Structured schemas
  const tripSchema = getTripSchema(pkg, "/same-tour");
  const faqSchema = pkg.meta.faq.length > 0 ? getFAQPageSchema(pkg.meta.faq) : null;
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Same Day Tours", path: "/same-tour" },
    { name: pkg.title.rendered, path: `/same-tour/${slug}` },
  ]);

  const overviewPlain = (pkg.meta.overview || "").trim();
  const contentHtml = (pkg.content?.rendered || "").trim();
  const contentPlain = contentHtml.replace(/<[^>]*>/g, "").trim();
  const showRichContent =
    Boolean(contentPlain) && contentPlain !== overviewPlain;

  return (
    <>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="py-12 px-6 max-w-[1600px] mx-auto w-full">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-[10px] uppercase tracking-wider text-foreground/50 mb-8 font-bold select-none">
          <Link href="/" className="hover:text-accent flex items-center gap-1">
            <span className="text-[12px] -mt-0.5">🏠</span> Home
          </Link>
          <span>›</span>
          <Link href="/same-tour" className="hover:text-accent">
            Same Day Tours
          </Link>
          <span>›</span>
          <span className="text-foreground/80">{pkg.title.rendered}</span>
        </div>

        {/* Title Header */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center space-x-3 text-accent text-xs font-semibold uppercase tracking-widest">
            <span>{pkg.categories_names?.join(" • ") || "Same Day Tour"}</span>
          </div>
          <h1 className="font-playfair text-3xl md:text-5xl font-bold tracking-wide text-foreground">
            {pkg.title.rendered}
          </h1>
          <div className="flex flex-wrap gap-6 text-xs text-foreground/60 font-light pt-2">
            <span className="flex items-center">
              <Calendar size={14} className="text-accent mr-1.5" />
              {pkg.meta.duration}
            </span>
            <span className="flex items-center">
              <MapPin size={14} className="text-accent mr-1.5" />
              {pkg.meta.map_location || "Bespoke coordinates"}
            </span>
          </div>
        </div>

        {/* Split Details & Sidebar Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Main Details */}
          <div className="lg:col-span-2 space-y-12">
            {/* Gallery Slider */}
            <PackageGallery
              images={pkg.meta.gallery_images}
              fallbackImage={pkg.featured_media_url}
              packageName={pkg.title.rendered}
            />

            {/* Overview */}
            {(overviewPlain || showRichContent) && (
              <section className="space-y-4">
                <h2 className="font-playfair text-2xl font-bold border-b border-[var(--border-color)] pb-3">
                  Overview
                </h2>
                {overviewPlain && (
                  <p className="text-sm text-foreground/85 leading-relaxed font-light">
                    {overviewPlain}
                  </p>
                )}
                {showRichContent && (
                  <div
                    className="text-sm text-foreground/85 leading-relaxed font-light space-y-3 [&_h2]:font-playfair [&_h2]:text-lg [&_h2]:font-bold [&_h2]:pt-2 [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1"
                    dangerouslySetInnerHTML={{ __html: contentHtml }}
                  />
                )}
              </section>
            )}

            {/* Highlights */}
            {pkg.meta.highlights.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-playfair text-2xl font-bold border-b border-[var(--border-color)] pb-3">
                  Highlights
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pkg.meta.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start text-xs text-foreground/90 font-light">
                      <span className="text-accent mr-2 font-bold shrink-0">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Day Wise Itinerary */}
            {pkg.meta.day_wise_itinerary.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-playfair text-2xl font-bold border-b border-[var(--border-color)] pb-3">
                  Detailed Itinerary
                </h2>
                <Accordion items={itineraryItems} allowMultiple />
              </section>
            )}

            {/* Inclusions & Exclusions */}
            {(pkg.meta.included_services.length > 0 || pkg.meta.excluded_services.length > 0) && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {pkg.meta.included_services.length > 0 && (
                  <div className="space-y-3 rounded-xl border border-[var(--border-color)] bg-white p-6">
                    <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                      <CheckCircle2 size={18} className="text-emerald-700 mr-2 shrink-0" />
                      Inclusions
                    </h3>
                    <ul className="space-y-2 text-xs text-foreground/85 font-light">
                      {pkg.meta.included_services.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-700 font-bold shrink-0">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {pkg.meta.excluded_services.length > 0 && (
                  <div className="space-y-3 rounded-xl border border-[var(--border-color)] bg-white p-6">
                    <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                      <XCircle size={18} className="text-stone-500 mr-2 shrink-0" />
                      Exclusions
                    </h3>
                    <ul className="space-y-2 text-xs text-foreground/85 font-light">
                      {pkg.meta.excluded_services.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-stone-500 font-bold shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* Hotels & Transportation */}
            {(pkg.meta.hotel_information || pkg.meta.transportation_information) && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {pkg.meta.hotel_information && (
                  <div className="space-y-3">
                    <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                      <Hotel size={18} className="text-accent mr-2" />
                      Hotel Accommodation
                    </h3>
                    <p className="text-xs text-foreground/80 leading-relaxed font-light">
                      {pkg.meta.hotel_information}
                    </p>
                  </div>
                )}
                {pkg.meta.transportation_information && (
                  <div className="space-y-3">
                    <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                      <Car size={18} className="text-accent mr-2" />
                      Transit & Transfers
                    </h3>
                    <p className="text-xs text-foreground/80 leading-relaxed font-light">
                      {pkg.meta.transportation_information}
                    </p>
                  </div>
                )}
              </section>
            )}

            {/* Package FAQs */}
            {pkgFaqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-playfair text-2xl font-bold border-b border-[var(--border-color)] pb-3">
                  Package FAQs
                </h2>
                <Accordion items={pkgFaqs} />
              </section>
            )}
          </div>

          {/* Right: Sticky Booking Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-[100px] space-y-6">
              {/* Book Now Button */}
              <a href="#booking-form" className="block w-full">
                <span className="w-full text-center block bg-accent hover:bg-accent-hover text-white font-semibold py-4 uppercase tracking-widest text-xs shadow-md transition-colors cursor-pointer">
                  Book This Journey Now
                </span>
              </a>

              {/* Inquiry Form */}
              <InquiryForm packageName={pkg.title.rendered} />
            </div>
          </div>
        </div>

        {/* Related Packages */}
        {relatedPackages.length > 0 && (
          <section className="mt-20 pt-16 border-t border-[var(--border-color)] space-y-8">
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground tracking-wide">
              Recommended Journeys
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPackages.map((rel) => (
                <PackageCard key={rel.id} pkg={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
