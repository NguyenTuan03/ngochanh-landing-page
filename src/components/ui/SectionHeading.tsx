import type { ReactNode } from "react";
import { HeadingAlign, HeadingTag } from "@/constants/enums";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  title: ReactNode;
  description?: string;
  align?: HeadingAlign;
  as?: HeadingTag;
  onDark?: boolean;
  display?: boolean;
  className?: string;
}

export function SectionHeading({
  id,
  title,
  description,
  align = HeadingAlign.Start,
  as: Tag = HeadingTag.H2,
  onDark = false,
  display = false,
  className,
}: SectionHeadingProps) {
  const isCenter = align === HeadingAlign.Center;

  return (
    <div className={cn(isCenter && "mx-auto max-w-[760px] text-center", className)}>
      <Tag
        id={id}
        className={cn(
          display
            ? "font-display text-[40px] leading-none font-extrabold uppercase md:text-[56px]"
            : "text-[32px] leading-[1.15] font-semibold text-balance md:text-[44px]",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-4 leading-[1.7]", onDark ? "text-ink-soft" : "text-muted")}>{description}</p>
      )}
    </div>
  );
}
