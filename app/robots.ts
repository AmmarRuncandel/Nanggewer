import type { MetadataRoute } from "next";
import { URL_SITUS } from "@/lib/situs";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/favicon.ico", "/desa/", "/aparatur/", "/contoh/"],
      // Panel admin dan endpoint internal tidak perlu diindeks.
      disallow: ["/nanggewer", "/api/"],
    },
    sitemap: `${URL_SITUS}/sitemap.xml`,
    host: URL_SITUS,
  };
}
