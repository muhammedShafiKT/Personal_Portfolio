import type { MetadataRoute } from "next";
import { profile } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = profile.portfolioUrl.replace(/\/$/, "");
  const allowedCrawlers = [
    "*",
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "Bytespider",
    "CCBot",
  ];

  return {
    rules: allowedCrawlers.map((userAgent) => ({
      userAgent,
      allow: "/",
    })),
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
