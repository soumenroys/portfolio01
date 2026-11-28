// app/robots.ts
// Every search engine and AI assistant is welcome to read and cite the site.
// The AI crawlers are named explicitly so the intent is clear to them (some
// only crawl when a rule names them), and so a future block on "*" cannot
// silently shut them out.
import type { MetadataRoute } from "next";
import { site } from "@/lib/seo";

const AI_AND_SEARCH_BOTS = [
  "Googlebot", "Google-Extended", "Bingbot", "DuckDuckBot", "Applebot", "Applebot-Extended", "YandexBot",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "CCBot", "Amazonbot", "meta-externalagent", "cohere-ai", "MistralAI-User", "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: ["/api/"] },
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
