import type { MetadataRoute } from "next";
import { getTravelPackages, getDestinations, getBlogs } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/packages`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/same-tour`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/destinations`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/golden-triangle`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/taj-varanasi`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/taj-khajuraho-varanasi`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/travel-guide`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/custom-package`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/legal-policies`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const [packages, destinations, blogs] = await Promise.all([
    getTravelPackages().catch(() => []),
    getDestinations().catch(() => []),
    getBlogs().catch(() => []),
  ]);

  const seenPackageUrls = new Set<string>();
  const packageRoutes: MetadataRoute.Sitemap = [];
  for (const pkg of packages) {
    if (!pkg.slug) continue;
    const isSameDay =
      pkg.slug.startsWith("same-day-") ||
      (Array.isArray(pkg.categories_names) && pkg.categories_names.includes("Same Day Tour"));
    const routeUrl = `${SITE_URL}${isSameDay ? "/same-tour" : "/packages"}/${pkg.slug}`;
    if (seenPackageUrls.has(routeUrl)) continue;
    seenPackageUrls.add(routeUrl);
    packageRoutes.push({
      url: routeUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  const destinationRoutes: MetadataRoute.Sitemap = destinations
    .filter((d) => Boolean(d.slug))
    .map((dest) => ({
      url: `${SITE_URL}/destinations/${dest.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  const blogRoutes: MetadataRoute.Sitemap = blogs
    .filter((b) => Boolean(b.slug))
    .map((post) => {
      const parsedDate = post.date ? new Date(post.date) : now;
      return {
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: Number.isNaN(parsedDate.getTime()) ? now : parsedDate,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    });

  return [...staticRoutes, ...packageRoutes, ...destinationRoutes, ...blogRoutes];
}
