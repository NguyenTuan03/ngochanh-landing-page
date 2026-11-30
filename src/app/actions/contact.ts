"use server";

import { COMPANY } from "@/constants/company";
import { DeliveryStatus, FormStatus } from "@/constants/enums";
import { isLikelyBot, parseContactForm, readValues } from "@/lib/contact-validation";
import { sendContactEmail } from "@/lib/mailer";
import type { ContactRequest, ContactState } from "@/types/contact";

const SUCCESS_STATE: ContactState = {
  status: FormStatus.Success,
  message: "Đã gửi yêu cầu. Chúng tôi sẽ gọi lại sớm.",
  errors: {},
  values: {},
};

function maskPhone(phone: string): string {
  return `${phone.slice(0, 3)}****${phone.slice(-3)}`;
}

async function deliverContactRequest(request: ContactRequest): Promise<boolean> {
  const log = { phone: maskPhone(request.phone), service: request.service, region: request.region };
  try {
    const status = await sendContactEmail(request);
    if (status === DeliveryStatus.Skipped) console.warn("[contact-request] chưa cấu hình SES, chỉ ghi log", log);
    return true;
  } catch (error) {
    console.error("[contact-request] gửi SES thất bại", log, error);
    return false;
  }
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const result = parseContactForm(formData);
  if (!result.ok) {
    return {
      status: FormStatus.Error,
      message: "Vui lòng kiểm tra lại các ô được đánh dấu.",
      errors: result.errors,
      values: readValues(formData),
    };
  }

  if (isLikelyBot(formData, Date.now())) return SUCCESS_STATE;
  const delivered = await deliverContactRequest(result.data);
  if (delivered) return SUCCESS_STATE;

  return {
    status: FormStatus.Error,
    message: `Chưa gửi được yêu cầu. Vui lòng gọi ${COMPANY.phoneDisplay} hoặc thử lại sau.`,
    errors: {},
    values: readValues(formData),
  };
}
