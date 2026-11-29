import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import type { ContactField } from "@/constants/enums";
import { cn } from "@/lib/utils";
import type { SelectOption } from "@/types/content";

const CONTROL_CLASS =
  "w-full rounded-lg border border-field-line bg-field p-[13px] text-base text-ink placeholder:text-muted aria-invalid:border-red-700";

interface FieldShellProps {
  name: ContactField;
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (describedBy: string | undefined) => ReactNode;
}

function FieldShell({ name, label, error, required, className, children }: FieldShellProps) {
  const errorId = error ? `${name}-error` : undefined;

  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {required && <span aria-hidden="true" className="text-red-700"> *</span>}
      </label>
      {children(errorId)}
      {error && (
        <p id={errorId} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

interface BaseFieldProps {
  name: ContactField;
  label: string;
  error?: string;
  className?: string;
}

type TextFieldProps = BaseFieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "className">;

export function TextField({ name, label, error, required, className, ...inputProps }: TextFieldProps) {
  return (
    <FieldShell name={name} label={label} error={error} required={required} className={className}>
      {(describedBy) => (
        <input id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={describedBy} required={required} className={CONTROL_CLASS} {...inputProps} />
      )}
    </FieldShell>
  );
}

type TextAreaFieldProps = BaseFieldProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "className">;

export function TextAreaField({ name, label, error, required, className, ...textareaProps }: TextAreaFieldProps) {
  return (
    <FieldShell name={name} label={label} error={error} required={required} className={className}>
      {(describedBy) => (
        <textarea id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={describedBy} required={required} className={CONTROL_CLASS} {...textareaProps} />
      )}
    </FieldShell>
  );
}

type SelectFieldProps<TValue extends string> = BaseFieldProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "name" | "className"> & { options: SelectOption<TValue>[]; placeholder: string };

export function SelectField<TValue extends string>({ name, label, error, required, className, options, placeholder, ...selectProps }: SelectFieldProps<TValue>) {
  return (
    <FieldShell name={name} label={label} error={error} required={required} className={className}>
      {(describedBy) => (
        <select id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={describedBy} required={required} className={CONTROL_CLASS} {...selectProps}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}
