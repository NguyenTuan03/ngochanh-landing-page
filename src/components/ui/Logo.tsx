import { COMPANY } from "@/constants/company";
import { cn } from "@/lib/utils";

interface LogoProps {
  onDark?: boolean;
  className?: string;
}

// Monogram NH trên nền vàng — cùng hình học với src/app/icon.svg.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="8" fill="#FFD60A" />
      <path
        fill="#1B2326"
        d="M10 14h7v36h-7zM23 14h7v36h-7zM10 14h7l13 36h-7zM34 14h7v36h-7zM47 14h7v36h-7zM41 29h6v6h-6z"
      />
    </svg>
  );
}

export function Logo({ onDark = false, className }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="size-8 flex-none sm:size-9" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-lg font-extrabold tracking-[0.5px] whitespace-nowrap sm:text-[22px] sm:tracking-[1px]", onDark ? "text-white" : "text-ink")}>
          {COMPANY.brandName.toUpperCase()}
        </span>
        <span className={cn("hidden text-[10px] font-semibold tracking-[1.5px] uppercase sm:block", onDark ? "text-ink-faint" : "text-muted")}>
          Sửa chữa · Thi công
        </span>
      </span>
    </span>
  );
}
