import type { CompanyInfo } from "@/types/content";

const DEFAULT_SITE_URL = "http://localhost:3000";

export const COMPANY: CompanyInfo = {
  legalName: "Công ty TNHH Ngọc Hạnh NT",
  brandName: "Ngọc Hạnh NT",
  foundedYear: 2013,
  address: {
    street: "Vĩnh Xuân",
    ward: "Vĩnh Thái",
    city: "Nha Trang",
    province: "Khánh Hòa",
    countryCode: "VN",
  },
  phoneDisplay: "0905 269 595",
  phoneTel: "+84905269595",
  email: "dntnngockhanh@yahoo.com.vn",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, ""),
  description:
    "Sửa chữa máy đào, máy ủi, xe lu và thi công đào đắp, san lấp mặt bằng tại Nha Trang và toàn tỉnh Khánh Hòa.",
  lastUpdated: "2026-11-29",
};
