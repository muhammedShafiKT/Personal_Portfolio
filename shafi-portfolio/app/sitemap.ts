import type { MetadataRoute } from "next";
import { profile } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profile.portfolioUrl.replace(/\/$/, "");
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
