import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Admin and client proposals are private.
      disallow: ["/admin", "/propuesta"],
    },
    sitemap: "https://www.asygnuz.com/sitemap.xml",
    host: "https://www.asygnuz.com",
  };
}
