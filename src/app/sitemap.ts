import type { MetadataRoute } from "next";
import { COMPANY } from "@/constants/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: COMPANY.siteUrl,
      lastModified: new Date(COMPANY.lastUpdated),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
