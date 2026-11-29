import { COMPANY } from "@/constants/company";
import { ImageSlot } from "@/constants/enums";
import { IMAGE_ASSETS } from "@/constants/images";
import { CONSTRUCTION_SERVICES, FAQ_ITEMS, REPAIR_SERVICES, SERVICE_AREAS } from "@/constants/content";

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
    description: COMPANY.description,
    url: COMPANY.siteUrl,
    logo: `${COMPANY.siteUrl}/apple-icon.png`,
    image: `${COMPANY.siteUrl}${IMAGE_ASSETS[ImageSlot.Hero].src}`,
    email: COMPANY.email,
    foundingDate: String(COMPANY.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street}, ${address.ward}`,
      addressLocality: address.city,
      addressRegion: address.province,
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
  return business;
}

function buildFaq(): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function buildStructuredData(): JsonLdNode {
  return { "@context": "https://schema.org", "@graph": [buildBusiness(), buildFaq()] };
}
