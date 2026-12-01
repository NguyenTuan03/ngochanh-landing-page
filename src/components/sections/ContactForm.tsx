"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitContact } from "@/app/actions/contact";
import { SelectField, TextAreaField, TextField } from "@/components/ui/FormField";
import { REGION_OPTIONS, SERVICE_OPTIONS } from "@/constants/content";
import { ContactField, FormStatus, Region } from "@/constants/enums";
import { MESSAGE_MAX_LENGTH, NAME_MAX_LENGTH, PHONE_MAX_LENGTH, REGION_OTHER_MAX_LENGTH } from "@/lib/contact-validation";
import { cn } from "@/lib/utils";
import type { ContactState } from "@/types/contact";

const INITIAL_STATE: ContactState = { status: FormStatus.Idle, message: "", errors: {}, values: {} };

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContact, INITIAL_STATE);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const { errors, values } = state;
  const [region, setRegion] = useState<string>(values[ContactField.Region] ?? "");

  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status === FormStatus.Idle) return;
    statusRef.current?.focus();
  }, [state]);

  return (
    <form action={formAction} noValidate className="relative grid gap-3.5 sm:grid-cols-2">
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor={ContactField.Honeypot}>Website</label>
        <input id={ContactField.Honeypot} name={ContactField.Honeypot} tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedAtRef} type="hidden" name={ContactField.StartedAt} defaultValue="" />

      <TextField name={ContactField.Name} label="Họ tên" placeholder="Nguyễn Văn A" autoComplete="name" required maxLength={NAME_MAX_LENGTH} defaultValue={values[ContactField.Name]} error={errors[ContactField.Name]} />
      <TextField name={ContactField.Phone} label="Số điện thoại / Zalo" placeholder="09xx xxx xxx" type="tel" inputMode="tel" autoComplete="tel" required maxLength={PHONE_MAX_LENGTH} defaultValue={values[ContactField.Phone]} error={errors[ContactField.Phone]} />
      <SelectField name={ContactField.Service} label="Dịch vụ" placeholder="Chọn dịch vụ" options={SERVICE_OPTIONS} required defaultValue={values[ContactField.Service] ?? ""} error={errors[ContactField.Service]} />
      <SelectField name={ContactField.Region} label="Khu vực" placeholder="Chọn khu vực" options={REGION_OPTIONS} required defaultValue={values[ContactField.Region] ?? ""} error={errors[ContactField.Region]} onValueChange={setRegion} />
      {region === Region.Other && (
        <TextField name={ContactField.RegionOther} label="Khu vực của bạn" placeholder="Ví dụ: Tuy Hòa, Phú Yên" required maxLength={REGION_OTHER_MAX_LENGTH} defaultValue={values[ContactField.RegionOther]} error={errors[ContactField.RegionOther]} className="sm:col-span-2" />
      )}
      <TextAreaField
        name={ContactField.Message}
        label="Mô tả công việc"
        placeholder="Loại máy, tình trạng hỏng hoặc khối lượng thi công..."
        rows={4}
        maxLength={MESSAGE_MAX_LENGTH}
        defaultValue={values[ContactField.Message]}
        error={errors[ContactField.Message]}
        className="sm:col-span-2"
      />
      <button
        type="submit"
        disabled={isPending}
        className="min-h-14 rounded-lg bg-accent p-4 font-bold text-ink transition-colors hover:bg-[#f0c800] disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
      >
        {isPending ? "Đang gửi..." : "Gửi yêu cầu"}
      </button>
      <p
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className={cn("text-sm sm:col-span-2", state.status === FormStatus.Error ? "text-red-700" : "text-green-800")}
      >
        {state.message}
      </p>
    </form>
  );
}
