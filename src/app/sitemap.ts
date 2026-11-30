import type { MetadataRoute } from "next";
import { COMPANY } from "@/constants/company";
import { SERVICE_PAGES } from "@/constants/service-pages";
import { getServicePath } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(COMPANY.lastUpdated);
  const servicePages: MetadataRoute.Sitemap = SERVICE_PAGES.map((page) => ({
    url: `${COMPANY.siteUrl}${getServicePath(page.slug)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [{ url: COMPANY.siteUrl, lastModified, changeFrequency: "monthly", priority: 1 }, ...servicePages];
}
