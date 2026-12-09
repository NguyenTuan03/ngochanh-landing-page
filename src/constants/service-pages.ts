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
    metaDescription: `Sửa máy đào, máy xúc tại xưởng ${COMPANY.address.street}, phường ${COMPANY.address.ward} hoặc lưu động tận công trình: gầm, bánh xích, hàn gầu, phục hồi cần. Gọi ${COMPANY.phoneDisplay}.`,
    heading: "Sửa máy đào tại Nha Trang",
    intro: `Xưởng ${COMPANY.brandName} ở ${getFullAddress()} nhận sửa máy đào bánh xích, bánh lốp và máy xúc từ năm ${COMPANY.foundedYear}. Máy đưa được về xưởng thì sửa tại xưởng; máy nằm ở công trường thì thợ chở đồ nghề đến tận nơi.`,
    imageSlot: ImageSlot.Repair,
    itemsTitle: "Hạng mục sửa máy đào",
    items: [
      { title: "Gầm, bánh xích", description: "Thay xích, con lăn, bánh sao, bánh dẫn hướng; căng chỉnh gầm." },
      { title: "Hàn gầu, phục hồi cần", description: "Hàn đắp gầu mòn, thay răng gầu, hàn nứt cần và tay gầu." },
    ],
    faqs: [
      {
        question: "Máy đào hỏng ở công trình có cần chở về xưởng không?",
        answer: `Không bắt buộc. Thợ đến tận công trình ở các khu vực xưởng phục vụ để kiểm tra và sửa tại chỗ; chỉ những hạng mục cần máy tiện, máy ép mới đưa chi tiết về xưởng.`,
      },
      {
        question: "Sửa máy đào ở Nha Trang báo giá thế nào?",
        answer: `Gọi hoặc nhắn Zalo ${COMPANY.phoneDisplay} với loại máy, đời máy và triệu chứng. Thợ kiểm tra rồi báo giá trước khi sửa.`,
      },
    ],
  },
  {
    slug: ServicePageSlug.Earthwork,
    serviceType: ServiceType.Construction,
    metaTitle: `Thi công mặt bằng Nha Trang, san lấp đào đất – ${COMPANY.brandName}`,
    metaDescription: `Nhận thi công mặt bằng tại Nha Trang: san lấp, đào đất, tà luy, phá dỡ công trình bằng máy đào 1,2 m³ và 1,8 m³ tại Nha Trang và Khánh Hòa. Khảo sát miễn phí, gọi ${COMPANY.phoneDisplay}.`,
    heading: "Thi công mặt bằng tại Nha Trang: san lấp, đào đất",
    intro: `${COMPANY.brandName} đưa máy đào 1,2 m³ và 1,8 m³, máy ủi, xe lu và xe tải đến công trình để thi công mặt bằng, san lấp, đào đất và phá dỡ cho nhà thầu và chủ đầu tư ở ${AREAS_TEXT}.`,
    imageSlot: ImageSlot.AboutSite,
    itemsTitle: "Hạng mục thi công",
    items: CONSTRUCTION_SERVICES,
    faqs: [
      {
        question: "Có khảo sát trước khi báo giá thi công không?",
        answer: "Có, khảo sát miễn phí. Thợ đến xem mặt bằng, khối lượng đất và đường vào cho máy rồi mới báo giá.",
      },
      {
        question: "Xưởng dùng loại máy đào nào để thi công?",
        answer: "Máy đào 1,2 m³ và 1,8 m³, dùng cho san lấp mặt bằng, đào đất, tà luy và phá dỡ công trình.",
      },
    ],
  },
];

export function findServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export const SERVICE_LINKS: LinkItem[] = SERVICE_PAGES.map((page) => ({ label: page.heading, href: getServicePath(page.slug) }));
