import type { ReactNode } from "react";
import { ButtonSize, ButtonVariant } from "@/constants/enums";
import { cn } from "@/lib/utils";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  [ButtonVariant.Primary]: "bg-accent text-ink hover:bg-[#f0c800]",
  [ButtonVariant.Outline]: "border border-ink text-ink hover:bg-ink hover:text-white",
  [ButtonVariant.OutlineOnDark]: "border-[1.5px] border-accent text-white hover:bg-accent hover:text-ink",
  [ButtonVariant.Dark]: "bg-ink text-white hover:bg-black",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  [ButtonSize.Md]: "min-h-11 px-4 text-sm",
  [ButtonSize.Lg]: "min-h-14 px-7 text-base",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Mở tab mới (link ngoài như Google Maps). */
  external?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = ButtonVariant.Primary,
  size = ButtonSize.Md,
  className,
  external = false,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap no-underline transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]",
        VARIANT_CLASS[variant],
        SIZE_CLASS[size],
        className,
      )}
    >
      {children}
    </a>
  );
}
