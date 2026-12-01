import type { LucideIcon } from "lucide-react";
import type { ImageSlot, Region, SectionId, ServicePageSlug, ServiceType, Weekday } from "@/constants/enums";

export interface ImageAsset {
  src: string;
  alt: string;
  placeholder: string;
}

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TextItem {
  title: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  location: string;
  imageSlot: ImageSlot;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  location: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterLine {
  label: string;
  href?: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  lines: FooterLine[];
}

export interface SelectOption<TValue extends string> {
  value: TValue;
  label: string;
}

export type ServiceOption = SelectOption<ServiceType>;
export type RegionOption = SelectOption<Region>;

export interface CompanyAddress {
  street: string;
  ward: string;
  city: string;
  province: string;
  postalCode: string;
  countryCode: string;
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface OpeningHours {
  days: Weekday[];
  opens: string;
  closes: string;
}

export interface ServicePage {
  slug: ServicePageSlug;
  serviceType: ServiceType;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  imageSlot: ImageSlot;
  itemsTitle: string;
  items: TextItem[];
  faqs: FaqItem[];
}

export interface AreaPage {
  region: Region;
  name: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  /** Quãng đường ước tính từ xưởng (km). */
  distanceKm: number;
  /** Thời gian thợ có mặt, ví dụ "trong 1 giờ". Để undefined khi chưa xác nhận. */
  arrivalTime?: string;
  imageSlot: ImageSlot;
  jobsTitle: string;
  jobs: TextItem[];
  faqs: FaqItem[];
}

export interface CompanyInfo {
  legalName: string;
  brandName: string;
  /** Mã số thuế (MST) — khớp hồ sơ đăng ký kinh doanh. */
  taxId: string;
  /** Địa chỉ theo đơn vị hành chính cũ (trước 01/07/2025), để khớp hồ sơ thuế cũ. */
  legacyAddressText: string;
  foundedYear: number;
  address: CompanyAddress;
  phoneDisplay: string;
  phoneTel: string;
  /** Số Zalo (dạng 0905…), dùng cho link zalo.me. */
  zaloPhone: string;
  zaloDisplay: string;
  email: string;
  siteUrl: string;
  description: string;
  lastUpdated: string;
  /** Tọa độ xưởng (Google Maps → giữ chuột tại xưởng → copy). Để undefined nếu chưa có. */
  geo?: GeoPoint;
  openingHours: OpeningHours[];
  /** Link hồ sơ Google Business Profile (Google Maps). */
  mapsProfileUrl?: string;
  /** Link hồ sơ chính thức: Google Business Profile, Facebook, Zalo OA… */
  sameAs: string[];
}
