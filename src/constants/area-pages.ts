import { COMPANY, OPENING_HOURS_TEXT } from "@/constants/company";
import { ImageSlot, Region } from "@/constants/enums";
import { getAreaPath } from "@/lib/utils";
import type { AreaPage, FaqItem, LinkItem } from "@/types/content";

const BRAND: string = COMPANY.brandName;
const PHONE: string = COMPANY.phoneDisplay;

function buildMetaDescription(name: string): string {
  return `Sửa máy đào lưu động và thi công đào đắp, san lấp tại ${name}, Khánh Hòa. Không tính phí di chuyển. Gọi ${PHONE}.`;
}

function travelFaq(name: string, distanceKm: number): FaqItem {
  return {
    question: `Thợ xuống ${name} sửa máy có tính phí đi lại không?`,
    answer: `Không. Từ xưởng ở Nam Nha Trang đến ${name} khoảng ${distanceKm} km, ${BRAND} không tính phí di chuyển; chỉ báo giá phần sửa chữa hoặc thi công sau khi kiểm tra.`,
  };
}

// TODO: điền arrivalTime và thêm công trình thật đã làm ở từng khu vực khi có số liệu.
export const AREA_PAGES: AreaPage[] = [
  {
    region: Region.NhaTrang,
    name: "Nha Trang",
    metaTitle: `Sửa máy đào, đào đắp tại Nha Trang – ${BRAND}`,
    metaDescription: buildMetaDescription("Nha Trang"),
    heading: "Sửa máy công trình và thi công đào đắp tại Nha Trang",
    intro: `Xưởng ${BRAND} nằm ngay trong Nha Trang, ở phường Nam Nha Trang. Máy chạy được thì đưa về xưởng; máy nằm ở công trình trong thành phố thì thợ mang đồ nghề đến tận nơi.`,
    distanceKm: 0,
    imageSlot: ImageSlot.Repair,
    jobsTitle: "Việc thường làm ở Nha Trang",
    jobs: [
      { title: "Đào móng nhà phố", description: "Đào móng, tầng hầm nhà ở trong hẻm và mặt phố, dùng máy đào nhỏ khi đường vào hẹp." },
      { title: "Sửa tại xưởng", description: "Sửa gầm, hàn phục hồi gầu và cần cho máy đào đưa về xưởng ở Nam Nha Trang." },
      { title: "Phá dỡ, dọn mặt bằng", description: "Phá dỡ nhà cũ, bốc xúc xà bần, dọn mặt bằng trước khi xây." },
    ],
    faqs: [
      {
        question: "Xưởng ở đâu trong Nha Trang?",
        answer: `${COMPANY.address.street}, phường ${COMPANY.address.ward}, ${COMPANY.address.province}. Mở cửa ${OPENING_HOURS_TEXT}.`,
      },
      {
        question: "Nhà trong hẻm nhỏ có đào móng bằng máy được không?",
        answer: "Được nếu hẻm đủ cho máy đào nhỏ vào. Thợ đến xem đường vào và mặt bằng trước rồi mới báo giá.",
      },
    ],
  },
  {
    region: Region.DienKhanh,
    name: "Diên Khánh",
    metaTitle: `Sửa máy đào, san lấp mặt bằng Diên Khánh – ${BRAND}`,
    metaDescription: buildMetaDescription("Diên Khánh"),
    heading: "Sửa máy đào và san lấp mặt bằng tại Diên Khánh",
    intro: `Diên Khánh giáp Nha Trang, khoảng 10 km từ xưởng ${BRAND}. Nhận san nền đất ở, đào mương và sửa máy tại chỗ cho chủ máy trong khu vực.`,
    distanceKm: 10,
    imageSlot: ImageSlot.AboutSite,
    jobsTitle: "Việc thường làm ở Diên Khánh",
    jobs: [
      { title: "San nền đất ở", description: "San lấp, lu nền cho lô đất ở và đất vườn trước khi xây nhà." },
      { title: "Đào mương, ao", description: "Đào mương thoát nước, nạo vét mương, đào ao cho vườn và trang trại." },
      { title: "Sửa máy tại bãi", description: "Thợ đến bãi máy hoặc công trình để sửa gầm, thay xích." },
    ],
    faqs: [
      travelFaq("Diên Khánh", 10),
      {
        question: "Có nhận san lấp lô đất nhỏ ở Diên Khánh không?",
        answer: "Có. Nhận cả lô đất nhỏ, khảo sát miễn phí rồi báo giá theo khối lượng.",
      },
    ],
  },
  {
    region: Region.CamLam,
    name: "Cam Lâm",
    metaTitle: `Thi công đào đắp, sửa máy đào Cam Lâm – ${BRAND}`,
    metaDescription: buildMetaDescription("Cam Lâm"),
    heading: "Thi công đào đắp và sửa máy đào tại Cam Lâm",
    intro: `Cam Lâm cách xưởng ${BRAND} khoảng 30 km theo quốc lộ 1. Nhận dọn mặt bằng, đào đắp cho công trình và sửa máy lưu động cho nhà thầu đang thi công trong khu vực.`,
    distanceKm: 30,
    imageSlot: ImageSlot.AboutSite,
    jobsTitle: "Việc thường làm ở Cam Lâm",
    jobs: [
      { title: "Dọn, san mặt bằng", description: "Phát quang, đào gốc, san lấp mặt bằng cho công trình và đất nông nghiệp." },
      { title: "Đào đắp công trình", description: "Đào móng, đắp nền, đào rãnh kỹ thuật cho nhà xưởng và công trình dân dụng." },
      { title: "Sửa máy lưu động", description: "Sửa máy đào ngay tại công trường để máy sớm chạy lại." },
    ],
    faqs: [
      travelFaq("Cam Lâm", 30),
      {
        question: "Nhà thầu ở Cam Lâm có đặt bảo dưỡng định kỳ được không?",
        answer: "Được. Thợ đến công trình theo lịch để thay dầu, lọc và kiểm tra tổng quát cho cả đội máy.",
      },
    ],
  },
  {
    region: Region.CamRanh,
    name: "Cam Ranh",
    metaTitle: `Sửa máy đào tại Cam Ranh – ${BRAND}`,
    metaDescription: buildMetaDescription("Cam Ranh"),
    heading: "Sửa máy đào và thi công tại Cam Ranh",
    intro: `Cam Ranh cách xưởng ${BRAND} khoảng 45 km. Thợ xuống tận công trường để sửa máy đào và nhận đào đắp, san lấp cho nhà thầu và chủ đầu tư.`,
    distanceKm: 45,
    imageSlot: ImageSlot.Repair,
    jobsTitle: "Việc thường làm ở Cam Ranh",
    jobs: [
      { title: "Sửa máy tại công trường", description: "Xử lý hư gầm, hàn gầu ngay tại chỗ, chỉ mang chi tiết về xưởng khi cần máy tiện, máy ép." },
      { title: "Hàn gầu, thay răng", description: "Hàn đắp gầu mòn và thay răng gầu cho máy đào làm đất đá." },
      { title: "San lấp, đào móng", description: "San lấp mặt bằng, đào móng nhà ở và nhà xưởng." },
    ],
    faqs: [
      travelFaq("Cam Ranh", 45),
      {
        question: "Máy hư nặng ở Cam Ranh có phải kéo về Nha Trang không?",
        answer: "Phần lớn hạng mục sửa được tại chỗ. Chỉ chi tiết cần gia công như trục, xi lanh mới tháo mang về xưởng rồi lắp lại.",
      },
    ],
  },
  {
    region: Region.NinhHoa,
    name: "Ninh Hòa",
    metaTitle: `Sửa máy đào, san lấp tại Ninh Hòa – ${BRAND}`,
    metaDescription: buildMetaDescription("Ninh Hòa"),
    heading: "Sửa máy đào và san lấp mặt bằng tại Ninh Hòa",
    intro: `Ninh Hòa cách xưởng ${BRAND} khoảng 35 km về phía bắc. Nhận san lấp, đào đắp và sửa máy lưu động cho công trình và chủ máy trong khu vực Ninh Hòa.`,
    distanceKm: 35,
    imageSlot: ImageSlot.AboutSite,
    jobsTitle: "Việc thường làm ở Ninh Hòa",
    jobs: [
      { title: "San lấp mặt bằng", description: "San lấp, lu nền cho nhà xưởng, kho bãi và đất ở." },
      { title: "Đào mương, nạo vét", description: "Đào mương thủy lợi, nạo vét kênh, đào ao nuôi." },
    ],
    faqs: [
      travelFaq("Ninh Hòa", 35),
      {
        question: "Có nhận nạo vét mương, ao ở Ninh Hòa không?",
        answer: "Có. Thợ khảo sát chiều dài, độ sâu và chỗ đổ đất rồi báo giá trước khi làm.",
      },
    ],
  },
];

export function findAreaPage(region: string): AreaPage | undefined {
  return AREA_PAGES.find((page) => page.region === region);
}

export const AREA_LINKS: LinkItem[] = AREA_PAGES.map((page) => ({ label: page.name, href: getAreaPath(page.region) }));
