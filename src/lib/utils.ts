import { COMPANY } from "@/constants/company";
import type { SectionId } from "@/constants/enums";

type ClassValue = string | false | null | undefined;

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

export function toAnchor(id: SectionId): string {
  return `#${id}`;
}

export function toHash(id: SectionId): string {
  return `/#${id}`;
}

export function getPhoneHref(fallback: SectionId): string {
  if (!COMPANY.phoneTel) return toHash(fallback);
  return `tel:${COMPANY.phoneTel}`;
}

export function getFullAddress(): string {
  const { street, ward, province } = COMPANY.address;
  return `${street}, phường ${ward}, ${province}`;
}

function getMapsQuery(): string {
  if (COMPANY.geo) return `${COMPANY.geo.latitude},${COMPANY.geo.longitude}`;
  return `${getFullAddress()}, Việt Nam`;
}

export function getMapEmbedUrl(): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(getMapsQuery())}&z=16&hl=vi&output=embed`;
}

export function getDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(getMapsQuery())}`;
}

export function getZaloUrl(): string {
  return `https://zalo.me/${COMPANY.zaloPhone}`;
}

export function getServicePath(slug: string): string {
  return `/dich-vu/${slug}`;
}

export function getAreaPath(region: string): string {
  return `/khu-vuc/${region}`;
}

export function formatDateVi(isoDate: string): string {
  return isoDate.split("-").reverse().join("/");
}

export function getEmailHref(): string | undefined {
  if (COMPANY.email.startsWith("[")) return undefined;
  return `mailto:${COMPANY.email}`;
}

export function toJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
