import type { MetadataRoute } from "next";
import { COMPANY } from "@/constants/company";

const AI_CRAWLERS: string[] = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${COMPANY.siteUrl}/sitemap.xml`,
  };
}
