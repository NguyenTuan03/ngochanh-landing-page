import type { ContactField, FormStatus, Region, ServiceType } from "@/constants/enums";

export interface ContactRequest {
  [ContactField.Name]: string;
  [ContactField.Phone]: string;
  [ContactField.Service]: ServiceType;
  [ContactField.Region]: Region;
  /** Chỉ có giá trị khi region = Region.Other. */
  [ContactField.RegionOther]: string;
  [ContactField.Message]: string;
}

export type ContactValues = Partial<Record<ContactField, string>>;

export type ContactErrors = Partial<Record<ContactField, string>>;

export interface ContactState {
  status: FormStatus;
  message: string;
  errors: ContactErrors;
  values: ContactValues;
}
