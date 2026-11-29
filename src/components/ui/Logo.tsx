import { COMPANY } from "@/constants/company";
import { LOGO_HEX_PATH, LOGO_LETTERS_PATH, LOGO_VIEWBOX } from "@/constants/logo";
import { cn } from "@/lib/utils";

interface LogoProps {
  onDark?: boolean;
  className?: string;
}

interface LogoMarkProps {
  onDark?: boolean;
  className?: string;
}

// Nền sáng: lục giác than chì + chữ vàng. Nền tối: đảo màu.
export function LogoMark({ onDark = false, className }: LogoMarkProps) {
  return (
    <svg viewBox={LOGO_VIEWBOX} aria-hidden="true" className={className}>
      <path d={LOGO_HEX_PATH} className={onDark ? "fill-accent" : "fill-ink"} />
      <path d={LOGO_LETTERS_PATH} className={onDark ? "fill-ink" : "fill-accent"} />
    </svg>
  );
}

export function Logo({ onDark = false, className }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark onDark={onDark} className="size-8 flex-none sm:size-10" />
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
