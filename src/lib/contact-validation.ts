import { ContactField, Region, ServiceType } from "@/constants/enums";
import type { ContactErrors, ContactRequest, ContactValues } from "@/types/contact";

export const NAME_MAX_LENGTH = 80;
export const PHONE_MAX_LENGTH = 16;
export const MESSAGE_MAX_LENGTH = 1000;
export const REGION_OTHER_MAX_LENGTH = 80;
export const MIN_FILL_TIME_MS = 3000;
const VN_PHONE_PATTERN = /^(\+84|84|0)\d{9,10}$/;
const TEXT_FIELDS: ContactField[] = [ContactField.Name, ContactField.Phone, ContactField.Service, ContactField.Region, ContactField.RegionOther, ContactField.Message];

const SERVICE_VALUES = new Set<string>(Object.values(ServiceType));
const REGION_VALUES = new Set<string>(Object.values(Region));

export type ParseResult = { ok: true; data: ContactRequest } | { ok: false; errors: ContactErrors };

export function readText(formData: FormData, field: ContactField): string {
  const value = formData.get(field);
  if (typeof value !== "string") return "";
  return value.trim();
}

export function readValues(formData: FormData): ContactValues {
  return Object.fromEntries(TEXT_FIELDS.map((field) => [field, readText(formData, field)]));
}

export function isLikelyBot(formData: FormData, now: number): boolean {
  if (readText(formData, ContactField.Honeypot)) return true;
  const startedAt = Number(readText(formData, ContactField.StartedAt));
  return !Number.isFinite(startedAt) || now - startedAt < MIN_FILL_TIME_MS;
}

function isServiceType(value: string): value is ServiceType {
  return SERVICE_VALUES.has(value);
}

function isRegion(value: string): value is Region {
  return REGION_VALUES.has(value);
}

function validateRegionOther(region: string, regionOther: string): string | undefined {
  if (region !== Region.Other) return undefined;
  if (regionOther && regionOther.length <= REGION_OTHER_MAX_LENGTH) return undefined;
  return `Vui lòng nhập khu vực (tối đa ${REGION_OTHER_MAX_LENGTH} ký tự).`;
}

function normalizePhone(phone: string): string {
  return phone.replace(/[\s.-]/g, "");
}

function validateText(name: string, phone: string, message: string): ContactErrors {
  const errors: ContactErrors = {};
  if (!name || name.length > NAME_MAX_LENGTH) errors[ContactField.Name] = `Vui lòng nhập họ tên (tối đa ${NAME_MAX_LENGTH} ký tự).`;
  if (!VN_PHONE_PATTERN.test(phone)) errors[ContactField.Phone] = "Số điện thoại chưa đúng, ví dụ: 0905 123 456.";
  if (message.length > MESSAGE_MAX_LENGTH) errors[ContactField.Message] = `Mô tả tối đa ${MESSAGE_MAX_LENGTH} ký tự.`;
  return errors;
}

export function parseContactForm(formData: FormData): ParseResult {
  const { name = "", phone = "", service = "", region = "", regionOther = "", message = "" } = readValues(formData);
  const normalizedPhone = normalizePhone(phone);
  const errors = validateText(name, normalizedPhone, message);
  const validService = isServiceType(service);
  const validRegion = isRegion(region);

  if (!validService) errors[ContactField.Service] = "Vui lòng chọn dịch vụ.";
  if (!validRegion) errors[ContactField.Region] = "Vui lòng chọn khu vực.";
  const regionOtherError = validateRegionOther(region, regionOther);
  if (regionOtherError) errors[ContactField.RegionOther] = regionOtherError;
  if (!validService || !validRegion || Object.keys(errors).length > 0) return { ok: false, errors };

  return { ok: true, data: { name, phone: normalizedPhone, service, region, regionOther: region === Region.Other ? regionOther : "", message } };
}
