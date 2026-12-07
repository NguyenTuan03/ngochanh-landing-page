import { AREA_LINKS } from "@/constants/area-pages";
import { COMPANY } from "@/constants/company";
import { Region, SectionId, ServicePageSlug, ServiceType } from "@/constants/enums";
import { getEmailHref, getFullAddress, getServicePath } from "@/lib/utils";
import type {
  FaqItem,
  FooterColumn,
  NavItem,
  ProjectItem,
  RegionOption,
  ServiceOption,
  TestimonialItem,
  TextItem,
} from "@/types/content";

// Chỉ điền công trình THẬT (tên + khu vực + ảnh). Mảng rỗng → ẩn mục "Công trình" và link "Dự án".
// Ví dụ: { title: "San lấp mặt bằng khu dân cư", location: "Cam Lâm" }
export const PROJECTS: ProjectItem[] = [];

const ALL_NAV_ITEMS: NavItem[] = [
  { id: SectionId.Repair, label: "Sửa chữa" },
  { id: SectionId.Construction, label: "Thi công" },
  { id: SectionId.Projects, label: "Dự án" },
  { id: SectionId.About, label: "Giới thiệu" },
  { id: SectionId.Contact, label: "Liên hệ" },
];

export const NAV_ITEMS: NavItem[] = ALL_NAV_ITEMS.filter((item) => item.id !== SectionId.Projects || PROJECTS.length > 0);

export const HERO_STATS: string[] = [
  `Thành lập ${COMPANY.foundedYear}`,
  "Sửa lưu động tận công trình",
  "Phục vụ Nha Trang và vùng lân cận",
];

export const REPAIR_SERVICES: TextItem[] = [
  { title: "Gầm và bánh xích", description: "Thay xích, con lăn, bánh sao, căng chỉnh gầm máy đào." },
  { title: "Hàn, gia công", description: "Hàn đắp gầu, phục hồi cần, tiện chi tiết theo mẫu." },
  { title: "Sửa lưu động", description: "Thợ chở đồ nghề đến công trình khi máy nằm tại chỗ." },
];

export const CONSTRUCTION_SERVICES: TextItem[] = [
  { title: "San lấp mặt bằng", description: "San ủi, lu lèn, tạo mặt bằng sẵn sàng thi công cho nhà ở, nhà xưởng, kho bãi." },
  { title: "Đào đất", description: "Đào móng, đào mương, rãnh kỹ thuật bằng máy đào 1,2 m³ và 1,8 m³." },
  { title: "Tà luy", description: "Đào, tạo và vét mái tà luy cho nền đường, mặt bằng và sườn đồi." },
  { title: "Phá dỡ công trình", description: "Phá dỡ nhà cũ và công trình bằng máy đào 1,2 m³ và 1,8 m³." },
  { title: "Thi công công trình", description: "Thi công phần đất cho đường nội bộ, công trình dân dụng và công ích quy mô vừa và nhỏ." },
];

export const CLIENT_GROUPS: TextItem[] = [
  { title: "Nhà thầu xây dựng", description: "Cung cấp máy và thợ cho phần đất, nền móng." },
  { title: "Chủ đầu tư dự án", description: "Chuẩn bị mặt bằng cho khu dân cư, nhà xưởng." },
  { title: "Chủ máy, đội xe", description: "Sửa chữa, bảo dưỡng định kỳ cho đội máy." },
  { title: "Công trình công ích", description: "Đường, mương thoát nước, hạ tầng địa phương." },
  { title: "Doanh nghiệp, KCN", description: "Hạ tầng nội bộ và bảo trì thiết bị." },
];

// TODO: thay bằng công trình thật + ảnh thật.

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
  { value: Region.Other, label: "Khu vực khác" },
];

export const SERVICE_AREAS: string[] = REGION_OPTIONS.filter((option) => option.value !== Region.Other).map((option) => option.label);

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Ngọc Hạnh NT sửa chữa những loại máy nào?",
    answer: `Máy đào, máy xúc và xe tải công trình — tại xưởng ở ${getFullAddress()} hoặc sửa lưu động tận công trình.`,
  },
  {
    question: "Máy hỏng ở công trường thì có thợ đến tận nơi không?",
    answer: "Có. Thợ mang đồ nghề đến tận công trình ở các khu vực xưởng phục vụ để chẩn đoán và sửa tại chỗ, giảm thời gian máy nằm chờ.",
  },
  {
    question: "Công ty nhận thi công ở những khu vực nào?",
    answer: `Xưởng nhận thi công tại ${SERVICE_AREAS.join(", ")}.`,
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
  {
    title: "Dịch vụ",
    lines: [
      { label: "Sửa máy đào Nha Trang", href: getServicePath(ServicePageSlug.ExcavatorRepair) },
      { label: "Thi công đào đắp, san lấp", href: getServicePath(ServicePageSlug.Earthwork) },
    ],
  },
  { title: "Khu vực", lines: AREA_LINKS },
  {
    title: "Liên hệ",
    lines: [
      { label: COMPANY.phoneDisplay, href: COMPANY.phoneTel ? `tel:${COMPANY.phoneTel}` : undefined },
      { label: COMPANY.email, href: getEmailHref() },
    ],
  },
];
