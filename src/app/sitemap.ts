import type { MetadataRoute } from "next";
import { COMPANY } from "@/constants/company";
import { AREA_PAGES } from "@/constants/area-pages";
import { SERVICE_PAGES } from "@/constants/service-pages";
import { getAreaPath, getServicePath } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(COMPANY.lastUpdated);
  const servicePages: MetadataRoute.Sitemap = SERVICE_PAGES.map((page) => ({
    url: `${COMPANY.siteUrl}${getServicePath(page.slug)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const areaPages: MetadataRoute.Sitemap = AREA_PAGES.map((page) => ({
    url: `${COMPANY.siteUrl}${getAreaPath(page.region)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [{ url: COMPANY.siteUrl, lastModified, changeFrequency: "monthly", priority: 1 }, ...servicePages, ...areaPages];
}
