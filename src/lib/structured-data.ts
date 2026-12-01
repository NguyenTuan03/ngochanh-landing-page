import { COMPANY } from "@/constants/company";
import { ImageSlot } from "@/constants/enums";
import { IMAGE_ASSETS } from "@/constants/images";
import { CONSTRUCTION_SERVICES, FAQ_ITEMS, REPAIR_SERVICES, SERVICE_AREAS } from "@/constants/content";
import { getAreaPath, getServicePath } from "@/lib/utils";
import type { AreaPage, FaqItem, ServicePage } from "@/types/content";

type JsonLdNode = Record<string, unknown>;

function toOffers(titles: string[]): JsonLdNode[] {
  return titles.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } }));
}

function buildBusiness(): JsonLdNode {
  const { address } = COMPANY;
  const business: JsonLdNode = {
    "@type": "HomeAndConstructionBusiness",
    "@id": `${COMPANY.siteUrl}/#business`,
    name: COMPANY.legalName,
    alternateName: COMPANY.brandName,
    legalName: COMPANY.legalName,
    taxID: COMPANY.taxId,
    description: COMPANY.description,
    url: COMPANY.siteUrl,
    logo: `${COMPANY.siteUrl}/apple-icon.png`,
    image: `${COMPANY.siteUrl}${IMAGE_ASSETS[ImageSlot.Hero].src}`,
    email: COMPANY.email,
    foundingDate: String(COMPANY.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street}, phường ${address.ward}`,
      addressLocality: address.city,
      addressRegion: address.province,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "City", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dịch vụ",
      itemListElement: toOffers([...REPAIR_SERVICES, ...CONSTRUCTION_SERVICES].map((item) => item.title)),
    },
  };
  if (COMPANY.phoneTel) business.telephone = COMPANY.phoneTel;
  if (COMPANY.sameAs.length > 0) business.sameAs = COMPANY.sameAs;
  if (COMPANY.openingHours.length > 0) {
    business.openingHoursSpecification = COMPANY.openingHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.days.map((day) => `https://schema.org/${day}`),
      opens: hours.opens,
      closes: hours.closes,
    }));
  }
  if (!COMPANY.geo) return business;

  const { latitude, longitude } = COMPANY.geo;
  business.geo = { "@type": "GeoCoordinates", latitude, longitude };
  business.hasMap = COMPANY.mapsProfileUrl ?? `https://www.google.com/maps?q=${latitude},${longitude}`;
  return business;
}

function buildFaq(items: FaqItem[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

function buildBreadcrumb(name: string, url: string): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${COMPANY.siteUrl}/` },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}

export function buildStructuredData(): JsonLdNode {
  return { "@context": "https://schema.org", "@graph": [buildBusiness(), buildFaq(FAQ_ITEMS)] };
}

export function buildServicePageData(page: ServicePage): JsonLdNode {
  const url = `${COMPANY.siteUrl}${getServicePath(page.slug)}`;
  const service: JsonLdNode = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.heading,
    description: page.metaDescription,
    url,
    provider: { "@id": `${COMPANY.siteUrl}/#business` },
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "City", name })),
    hasOfferCatalog: { "@type": "OfferCatalog", name: page.itemsTitle, itemListElement: toOffers(page.items.map((item) => item.title)) },
  };
  return { "@context": "https://schema.org", "@graph": [buildBusiness(), service, buildBreadcrumb(page.heading, url), buildFaq(page.faqs)] };
}

export function buildAreaPageData(page: AreaPage): JsonLdNode {
  const url = `${COMPANY.siteUrl}${getAreaPath(page.region)}`;
  const service: JsonLdNode = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.heading,
    description: page.metaDescription,
    url,
    provider: { "@id": `${COMPANY.siteUrl}/#business` },
    areaServed: { "@type": "City", name: page.name },
    hasOfferCatalog: { "@type": "OfferCatalog", name: page.jobsTitle, itemListElement: toOffers(page.jobs.map((job) => job.title)) },
  };
  return { "@context": "https://schema.org", "@graph": [buildBusiness(), service, buildBreadcrumb(page.heading, url), buildFaq(page.faqs)] };
}
