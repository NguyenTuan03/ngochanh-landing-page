import {
  Building2,
  Cable,
  Cog,
  Cpu,
  Droplets,
  Factory,
  Flame,
  HardHat,
  House,
  Landmark,
  Truck,
  Wrench,
} from "lucide-react";
import { COMPANY } from "@/constants/company";
import { Region, SectionId, ServiceType } from "@/constants/enums";
import { getEmailHref, getFullAddress } from "@/lib/utils";
import type {
  FaqItem,
  FeatureItem,
  FooterColumn,
  NavItem,
  ProjectItem,
  RegionOption,
  ServiceOption,
  TestimonialItem,
  TextItem,
} from "@/types/content";

export const NAV_ITEMS: NavItem[] = [
  { id: SectionId.Repair, label: "Sửa chữa" },
  { id: SectionId.Construction, label: "Thi công" },
  { id: SectionId.Projects, label: "Dự án" },
  { id: SectionId.About, label: "Giới thiệu" },
  { id: SectionId.Contact, label: "Liên hệ" },
];

export const HERO_STATS: string[] = [
  `Thành lập ${COMPANY.foundedYear}`,
  "[Số] thợ kỹ thuật",
  "Sửa lưu động tận công trình",
  "Phục vụ toàn tỉnh Khánh Hòa",
];

export const REPAIR_SERVICES: FeatureItem[] = [
  { icon: Cog, title: "Đại tu động cơ", description: "Kiểm tra, thay thế, phục hồi động cơ diesel máy công trình." },
  { icon: Droplets, title: "Hệ thống thủy lực", description: "Bơm, xi lanh, van, ống dầu: chẩn đoán và sửa chữa rò rỉ, yếu áp." },
  { icon: Cable, title: "Gầm & bánh xích", description: "Thay xích, con lăn, bánh sao, căng chỉnh gầm máy đào, máy ủi." },
  { icon: Flame, title: "Hàn & gia công cơ khí", description: "Hàn đắp gầu, phục hồi cần, gia công chi tiết theo mẫu." },
  { icon: Cpu, title: "Điện & chẩn đoán", description: "Kiểm tra hệ thống điện, cảm biến, bảng điều khiển." },
  { icon: Wrench, title: "Sửa chữa lưu động", description: "Thợ mang đồ nghề đến tận công trình khi máy hỏng." },
];

export const CONSTRUCTION_SERVICES: TextItem[] = [
  { title: "Đào móng công trình", description: "Đào móng nhà ở, nhà xưởng, công trình dân dụng đúng cao độ thiết kế." },
  { title: "Đào mương, rãnh kỹ thuật", description: "Đào rãnh thoát nước, mương điện, cấp nước cho hạ tầng." },
  { title: "San lấp, chuẩn bị mặt bằng", description: "San ủi, lu lèn, tạo mặt bằng sẵn sàng thi công." },
  { title: "Phá dỡ công trình", description: "Phá dỡ nhà cũ, kết cấu bê tông bằng máy đào gắn búa." },
  { title: "Dọn dẹp, vận chuyển xà bần", description: "Bốc xúc và chở xà bần, đất thải bằng xe tải." },
  { title: "Hạ tầng dân dụng", description: "Thi công đường nội bộ, công trình công ích quy mô vừa và nhỏ." },
];

export const CLIENT_GROUPS: FeatureItem[] = [
  { icon: HardHat, title: "Nhà thầu xây dựng", description: "Cung cấp máy và thợ cho phần đất, nền móng." },
  { icon: Building2, title: "Chủ đầu tư dự án", description: "Chuẩn bị mặt bằng cho khu dân cư, nhà xưởng." },
  { icon: House, title: "Hộ gia đình", description: "Đào móng, san nền, phá dỡ nhà cũ." },
  { icon: Truck, title: "Chủ máy, đội xe", description: "Sửa chữa, bảo dưỡng định kỳ cho đội máy." },
  { icon: Landmark, title: "Công trình công ích", description: "Đường, mương thoát nước, hạ tầng địa phương." },
  { icon: Factory, title: "Doanh nghiệp, KCN", description: "Hạ tầng nội bộ và bảo trì thiết bị." },
];

// TODO: thay bằng công trình thật + ảnh thật.
export const PROJECTS: ProjectItem[] = [
  { title: "[Tên công trình]", location: "Nha Trang" },
  { title: "[Tên công trình]", location: "Cam Lâm" },
  { title: "[Tên công trình]", location: "Diên Khánh" },
];

// Chỉ điền nhận xét THẬT của khách hàng — không tự viết.
export const TESTIMONIALS: TestimonialItem[] = [
  { quote: "[Nhận xét thật của khách hàng]", author: "[Tên khách hàng]", location: "[Khu vực]" },
  { quote: "[Nhận xét thật của khách hàng]", author: "[Tên khách hàng]", location: "[Khu vực]" },
  { quote: "[Nhận xét thật của khách hàng]", author: "[Tên khách hàng]", location: "[Khu vực]" },
];


export const SERVICE_OPTIONS: ServiceOption[] = [
  { value: ServiceType.Repair, label: "Sửa chữa xe cơ giới" },
  { value: ServiceType.Construction, label: "Thi công máy đào" },
  { value: ServiceType.Other, label: "Khác" },
];

export const REGION_OPTIONS: RegionOption[] = [
  { value: Region.NhaTrang, label: "Nha Trang" },
  { value: Region.CamRanh, label: "Cam Ranh" },
  { value: Region.NinhHoa, label: "Ninh Hòa" },
  { value: Region.DienKhanh, label: "Diên Khánh" },
  { value: Region.CamLam, label: "Cam Lâm" },
  { value: Region.VanNinh, label: "Vạn Ninh" },
  { value: Region.Other, label: "Khu vực khác" },
];

export const SERVICE_AREAS: string[] = REGION_OPTIONS.filter((option) => option.value !== Region.Other).map((option) => option.label);

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Ngọc Hạnh NT sửa chữa những loại máy nào?",
    answer: "Máy đào, máy ủi, máy xúc, xe lu và xe tải công trình — tại xưởng ở Vĩnh Thái, Nha Trang hoặc sửa lưu động tận công trình.",
  },
  {
    question: "Máy hỏng ở công trường thì có thợ đến tận nơi không?",
    answer: "Có. Thợ mang đồ nghề đến tận công trình trong tỉnh Khánh Hòa để chẩn đoán và sửa tại chỗ, giảm thời gian máy nằm chờ.",
  },
  {
    question: "Công ty nhận thi công ở những khu vực nào?",
    answer: `Toàn tỉnh Khánh Hòa: ${SERVICE_AREAS.join(", ")}.`,
  },
  {
    question: "Làm sao để nhận báo giá thi công hoặc sửa chữa?",
    answer: "Gọi điện hoặc gửi form liên hệ với loại máy, tình trạng hỏng hoặc khối lượng thi công. Chúng tôi khảo sát miễn phí và gọi lại báo giá.",
  },
  {
    question: "Ngọc Hạnh NT hoạt động từ khi nào?",
    answer: `Từ năm ${COMPANY.foundedYear}, trụ sở tại ${getFullAddress()}.`,
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  { title: "Sửa chữa", lines: [{ label: "Máy đào, máy ủi" }, { label: "Xe lu, máy xúc" }, { label: "Sửa lưu động" }] },
  { title: "Thi công", lines: [{ label: "Đào móng, san lấp" }, { label: "Phá dỡ, vận chuyển" }] },
  {
    title: "Liên hệ",
    lines: [
      { label: COMPANY.phoneDisplay, href: COMPANY.phoneTel ? `tel:${COMPANY.phoneTel}` : undefined },
      { label: COMPANY.email, href: getEmailHref() },
    ],
  },
];
