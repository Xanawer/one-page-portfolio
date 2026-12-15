import type { MetadataRoute } from "next";

const SITE_URL = "https://www.jameslimzz.me";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/offload`,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/offload/privacy`,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
