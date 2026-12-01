import { Weekday } from "@/constants/enums";
import type { CompanyInfo } from "@/types/content";

const DEFAULT_SITE_URL = "http://localhost:3000";

const MAPS_PROFILE_URL = "https://g.page/r/CeB1XMdzGh59EBM";

export const COMPANY: CompanyInfo = {
  legalName: "Công ty TNHH Ngọc Hạnh NT",
  brandName: "Ngọc Hạnh NT",
  taxId: "4201580076",
  legacyAddressText: "Số 75 đường Phong Châu, thôn Vĩnh Xuân, xã Vĩnh Thái, TP. Nha Trang, tỉnh Khánh Hòa",
  foundedYear: 2013,
  address: {
    street: "75 Phong Châu",
    ward: "Nam Nha Trang",
    city: "Nha Trang",
    province: "Khánh Hòa",
    postalCode: "57136",
    countryCode: "VN",
  },
  phoneDisplay: "0905 269 595",
  phoneTel: "+84905269595",
  zaloPhone: "0905269595",
  zaloDisplay: "0905 269 595",
  email: "dntnngockhanh@yahoo.com.vn",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, ""),
  description:
    "Sửa chữa máy đào, máy ủi, xe lu và thi công đào đắp, san lấp mặt bằng tại Nha Trang và toàn tỉnh Khánh Hòa.",
  lastUpdated: "2026-11-30",
  geo: { latitude: 12.232774, longitude: 109.16916 },
  openingHours: [
    {
      days: [Weekday.Monday, Weekday.Tuesday, Weekday.Wednesday, Weekday.Thursday, Weekday.Friday, Weekday.Saturday],
      opens: "08:00",
      closes: "17:30",
    },
  ],
  mapsProfileUrl: MAPS_PROFILE_URL,
  // TODO: thêm Fanpage / Zalo OA khi có.
  sameAs: [MAPS_PROFILE_URL, "https://www.facebook.com/okieuhanh"],
};

export const OPENING_HOURS_TEXT = "Thứ 2 – Thứ 7, 8:00–17:30";
