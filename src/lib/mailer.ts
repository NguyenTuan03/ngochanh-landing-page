import "server-only";
import { SendEmailCommand, SESv2Client } from "@aws-sdk/client-sesv2";
import { COMPANY } from "@/constants/company";
import { REGION_OPTIONS, SERVICE_OPTIONS } from "@/constants/content";
import { DeliveryStatus } from "@/constants/enums";
import type { ContactRequest } from "@/types/contact";
import type { SelectOption } from "@/types/content";

interface MailConfig {
  region: string;
  from: string;
  to: string;
}

interface ContactEmail {
  subject: string;
  text: string;
}

let sesClient: SESv2Client | null = null;

// Đọc lúc chạy (không phải lúc build). Thiếu biến → chưa bật gửi mail.
function readMailConfig(): MailConfig | null {
  const region = process.env.SES_REGION;
  const from = process.env.SES_FROM_EMAIL;
  if (!region || !from) return null;
  return { region, from, to: process.env.CONTACT_TO_EMAIL || COMPANY.email };
}

function getClient(region: string): SESv2Client {
  if (!sesClient) sesClient = new SESv2Client({ region });
  return sesClient;
}

function findLabel<T extends string>(options: SelectOption<T>[], value: T): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

// Chặn xuống dòng trong tiêu đề email.
function toSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function buildContactEmail(request: ContactRequest): ContactEmail {
  const service = findLabel(SERVICE_OPTIONS, request.service);
  const regionLabel = findLabel(REGION_OPTIONS, request.region);
  const region = request.regionOther ? `${regionLabel}: ${toSingleLine(request.regionOther)}` : regionLabel;

  return {
    subject: toSingleLine(`[Website] ${service} – ${request.name} – ${request.phone}`),
    text: [
      "Yêu cầu mới từ website",
      "",
      `Họ tên: ${request.name}`,
      `Số điện thoại / Zalo: ${request.phone}`,
      `Dịch vụ: ${service}`,
      `Khu vực: ${region}`,
      "",
      "Mô tả công việc:",
      request.message || "(không ghi)",
    ].join("\n"),
  };
}

export async function sendContactEmail(request: ContactRequest): Promise<DeliveryStatus> {
  const config = readMailConfig();
  if (!config) return DeliveryStatus.Skipped;

  const email = buildContactEmail(request);
  await getClient(config.region).send(
    new SendEmailCommand({
      FromEmailAddress: `Website ${COMPANY.brandName} <${config.from}>`,
      Destination: { ToAddresses: [config.to] },
      Content: {
        Simple: {
          Subject: { Data: email.subject, Charset: "UTF-8" },
          Body: { Text: { Data: email.text, Charset: "UTF-8" } },
        },
      },
    }),
  );
  return DeliveryStatus.Sent;
}
