"use server";

import { FormStatus } from "@/constants/enums";
import { isLikelyBot, parseContactForm, readValues } from "@/lib/contact-validation";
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

// TODO: nối kênh nhận thật (email SMTP / Zalo OA / Google Sheet) + rate limit theo IP.
async function deliverContactRequest(request: ContactRequest): Promise<void> {
  console.info("[contact-request]", { phone: maskPhone(request.phone), service: request.service, region: request.region });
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
  await deliverContactRequest(result.data);
  return SUCCESS_STATE;
}
