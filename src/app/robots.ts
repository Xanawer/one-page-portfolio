import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/offload", "/offload/privacy"],
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.jameslimzz.me/sitemap.xml",
    host: "https://www.jameslimzz.me",
  };
}
