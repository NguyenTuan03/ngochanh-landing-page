import { COMPANY } from "@/constants/company";
import { CONSTRUCTION_SERVICES, SERVICE_AREAS } from "@/constants/content";
import { ImageSlot, ServicePageSlug, ServiceType } from "@/constants/enums";
import { getFullAddress, getServicePath } from "@/lib/utils";
import type { LinkItem, ServicePage } from "@/types/content";

const AREAS_TEXT: string = SERVICE_AREAS.join(", ");

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: ServicePageSlug.ExcavatorRepair,
    serviceType: ServiceType.Repair,
    metaTitle: `Sửa máy đào tại Nha Trang – Xưởng ${COMPANY.brandName}`,
    metaDescription: `Sửa máy đào, máy xúc tại xưởng ${COMPANY.address.street}, phường ${COMPANY.address.ward} hoặc lưu động tận công trình: động cơ, thủy lực, gầm, điện. Gọi ${COMPANY.phoneDisplay}.`,
    heading: "Sửa máy đào tại Nha Trang",
    intro: `Xưởng ${COMPANY.brandName} ở ${getFullAddress()} nhận sửa máy đào bánh xích, bánh lốp và máy xúc từ năm ${COMPANY.foundedYear}. Máy đưa được về xưởng thì sửa tại xưởng; máy nằm ở công trường thì thợ chở đồ nghề đến tận nơi.`,
    imageSlot: ImageSlot.Repair,
    itemsTitle: "Hạng mục sửa máy đào",
    items: [
      { title: "Động cơ", description: "Máy yếu, khói đen, hao dầu, khó nổ: kiểm tra kim phun, bơm cao áp, đại tu piston, xéc-măng." },
      { title: "Thủy lực", description: "Cần, gầu yếu hoặc trôi: kiểm tra bơm chính, van chia, phớt xi lanh, thay ống dầu rò." },
      { title: "Gầm, bánh xích", description: "Thay xích, con lăn, bánh sao, bánh dẫn hướng; căng chỉnh gầm." },
      { title: "Hàn gầu, phục hồi cần", description: "Hàn đắp gầu mòn, thay răng gầu, hàn nứt cần và tay gầu." },
      { title: "Điện, cảm biến", description: "Dò chập, thay cảm biến, sửa lỗi bảng điều khiển." },
    ],
    faqs: [
      {
        question: "Máy đào hỏng ở công trình có cần chở về xưởng không?",
        answer: `Không bắt buộc. Thợ đến tận công trình trong tỉnh Khánh Hòa để kiểm tra và sửa tại chỗ; chỉ những hạng mục cần máy tiện, máy ép mới đưa chi tiết về xưởng.`,
      },
      {
        question: "Sửa máy đào ở Nha Trang báo giá thế nào?",
        answer: `Gọi ${COMPANY.phoneDisplay} hoặc gửi form với loại máy, đời máy và triệu chứng. Thợ kiểm tra rồi báo giá trước khi sửa.`,
      },
    ],
  },
  {
    slug: ServicePageSlug.DozerRollerRepair,
    serviceType: ServiceType.Repair,
    metaTitle: `Sửa máy ủi, xe lu tại Khánh Hòa – ${COMPANY.brandName}`,
    metaDescription: `Sửa máy ủi, xe lu rung, xe lu tĩnh và xe tải công trình tại Nha Trang, Khánh Hòa. Sửa tại xưởng hoặc lưu động. Gọi ${COMPANY.phoneDisplay}.`,
    heading: "Sửa máy ủi, xe lu tại Khánh Hòa",
    intro: `Ngoài máy đào, ${COMPANY.brandName} sửa máy ủi, xe lu và xe tải công trình cho nhà thầu và chủ máy ở ${AREAS_TEXT}.`,
    imageSlot: ImageSlot.AboutMechanic,
    itemsTitle: "Hạng mục sửa máy ủi, xe lu",
    items: [
      { title: "Động cơ diesel", description: "Đại tu, thay bơm cao áp, xử lý máy nóng, hao nhớt." },
      { title: "Hộp số, truyền động", description: "Kiểm tra ly hợp, hộp số, cầu, láp; thay bạc đạn, bánh răng." },
      { title: "Hệ rung xe lu", description: "Xe lu mất rung hoặc rung yếu: kiểm tra mô tơ rung, bơm rung, bạc quả lô." },
      { title: "Lưỡi ủi, gầm", description: "Thay lưỡi ủi, hàn phục hồi khung, thay xích và con lăn máy ủi." },
      { title: "Bảo dưỡng định kỳ", description: "Thay dầu, lọc, kiểm tra tổng quát cho đội máy của nhà thầu." },
    ],
    faqs: [
      {
        question: "Có nhận bảo dưỡng định kỳ cho cả đội máy không?",
        answer: "Có. Nhà thầu và chủ máy có thể đặt lịch bảo dưỡng định kỳ cho nhiều máy, thợ đến bãi máy hoặc công trình để làm.",
      },
      {
        question: "Sửa xe lu ở những khu vực nào?",
        answer: `Toàn tỉnh Khánh Hòa: ${AREAS_TEXT}.`,
      },
    ],
  },
  {
    slug: ServicePageSlug.Earthwork,
    serviceType: ServiceType.Construction,
    metaTitle: `Thi công đào đắp, san lấp mặt bằng Khánh Hòa – ${COMPANY.brandName}`,
    metaDescription: `Đào móng, đào mương, san lấp mặt bằng, phá dỡ bằng máy đào tại Nha Trang và Khánh Hòa. Khảo sát miễn phí, gọi ${COMPANY.phoneDisplay}.`,
    heading: "Thi công đào đắp, san lấp mặt bằng tại Khánh Hòa",
    intro: `${COMPANY.brandName} đưa máy đào, máy ủi, xe lu và xe tải đến công trình để đào móng, san lấp và phá dỡ cho hộ gia đình, nhà thầu và chủ đầu tư ở ${AREAS_TEXT}.`,
    imageSlot: ImageSlot.AboutSite,
    itemsTitle: "Hạng mục thi công",
    items: CONSTRUCTION_SERVICES,
    faqs: [
      {
        question: "Có khảo sát trước khi báo giá thi công không?",
        answer: "Có, khảo sát miễn phí. Thợ đến xem mặt bằng, khối lượng đất và đường vào cho máy rồi mới báo giá.",
      },
      {
        question: "Nhận thi công cho nhà ở dân dụng nhỏ không?",
        answer: "Có. Nhận cả đào móng nhà ở, san nền, phá dỡ nhà cũ cho hộ gia đình, không chỉ công trình lớn.",
      },
    ],
  },
];

export function findServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export const SERVICE_LINKS: LinkItem[] = SERVICE_PAGES.map((page) => ({ label: page.heading, href: getServicePath(page.slug) }));
