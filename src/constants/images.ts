import { ImageSlot } from "@/constants/enums";
import type { ImageAsset } from "@/types/content";

// Đặt file vào public/images/ đúng tên bên dưới. Thiếu file → hiện khung tạm (placeholder).
// Nguồn gợi ý + giấy phép: docs/image-credits.md
export const IMAGE_ASSETS: Record<ImageSlot, ImageAsset> = {
  [ImageSlot.Hero]: {
    src: "/images/hero.jpg",
    alt: "Máy đào đang thi công trên công trường",
    placeholder: "Ảnh nền: máy đào / xưởng sửa chữa",
  },
  [ImageSlot.AboutMechanic]: {
    src: "/images/about-mechanic.jpg",
    alt: "Thợ kỹ thuật sửa chữa động cơ máy công trình",
    placeholder: "Ảnh: thợ kỹ thuật",
  },
  [ImageSlot.AboutTeam]: {
    src: "/images/about-team.jpg",
    alt: "Đội ngũ kỹ thuật tại công trường",
    placeholder: "Ảnh: đội ngũ tại công trường",
  },
  [ImageSlot.AboutSite]: {
    src: "/images/about-site.jpg",
    alt: "Máy đào đào móng công trình",
    placeholder: "Ảnh: hố móng đang đào",
  },
  [ImageSlot.Repair]: {
    src: "/images/repair.jpg",
    alt: "Hàn và phục hồi chi tiết máy công trình",
    placeholder: "Ảnh: hàn, phục hồi chi tiết",
  },
  [ImageSlot.Contact]: {
    src: "/images/contact.jpg",
    alt: "Máy đào làm việc tại công trình",
    placeholder: "Ảnh: máy đào tại công trình Khánh Hòa",
  },
};
