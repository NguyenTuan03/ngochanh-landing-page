import { COMPANY } from "@/constants/company";
import { CONSTRUCTION_SERVICES, REPAIR_SERVICES, SERVICE_AREAS } from "@/constants/content";
import { getFullAddress } from "@/lib/utils";
import type { TextItem } from "@/types/content";

function toList(items: TextItem[]): string {
  return items.map((item) => `- ${item.title}: ${item.description}`).join("\n");
}

function buildLlmsText(): string {
  return [
    `# ${COMPANY.legalName}`,
    `> ${COMPANY.description} Hoạt động từ năm ${COMPANY.foundedYear}.`,
    [
      `- Địa chỉ: ${getFullAddress()}, Việt Nam`,
      `- Điện thoại: ${COMPANY.phoneDisplay}`,
      `- Email: ${COMPANY.email}`,
      `- Khu vực phục vụ: ${SERVICE_AREAS.join(", ")}`,
      `- Cập nhật: ${COMPANY.lastUpdated}`,
    ].join("\n"),
    `## Sửa chữa xe cơ giới\n\n${toList(REPAIR_SERVICES)}`,
    `## Thi công máy đào\n\n${toList(CONSTRUCTION_SERVICES)}`,
    `## Trang\n\n- [Trang chủ](${COMPANY.siteUrl}/): dịch vụ, hỏi đáp và form báo giá`,
  ].join("\n\n");
}

export function GET(): Response {
  return new Response(`${buildLlmsText()}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
