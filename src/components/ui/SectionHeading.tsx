import type { ReactNode } from "react";
import { HeadingAlign } from "@/constants/enums";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: HeadingAlign;
  onDark?: boolean;
  display?: boolean;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = HeadingAlign.Start,
  onDark = false,
  display = false,
  className,
}: SectionHeadingProps) {
  const isCenter = align === HeadingAlign.Center;

  return (
    <div className={cn(isCenter && "mx-auto max-w-[760px] text-center", className)}>
      <p className={cn("mb-3 text-[13px] font-bold tracking-[2px] uppercase", onDark ? "text-accent" : "text-ochre")}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          display
            ? "font-display text-[40px] leading-none font-extrabold uppercase md:text-[56px]"
            : "text-[32px] leading-[1.15] font-semibold text-balance md:text-[44px]",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 leading-[1.7]", onDark ? "text-ink-soft" : "text-muted")}>{description}</p>
      )}
    </div>
  );
}
