import type { MetadataRoute } from "next";
import { IS_INDEXABLE } from "@/constants/app-env";
import { COMPANY } from "@/constants/company";

const AI_CRAWLERS: string[] = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  if (!IS_INDEXABLE) return { rules: [{ userAgent: "*", disallow: "/" }] };

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${COMPANY.siteUrl}/sitemap.xml`,
  };
}
