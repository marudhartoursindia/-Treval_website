import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/api/media/"],
      disallow: [
        "/admin/",
        "/wp-admin/",
        "/wp-includes/",
        "/api/admin/",
        "/api/upload/",
        "/preview/",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
