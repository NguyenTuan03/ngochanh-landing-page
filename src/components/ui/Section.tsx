import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionTone, type SectionId } from "@/constants/enums";
import { cn } from "@/lib/utils";

const TONE_CLASS: Record<SectionTone, string> = {
  [SectionTone.Light]: "bg-white text-ink",
  [SectionTone.Stone]: "bg-stone text-ink",
  [SectionTone.Dark]: "bg-ink text-white",
};

interface SectionProps {
  id?: SectionId;
  labelledBy: string;
  tone?: SectionTone;
  children: ReactNode;
  className?: string;
}

export function Section({ id, labelledBy, tone = SectionTone.Light, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={TONE_CLASS[tone]}>
      <Container className={cn("py-16 md:py-24", className)}>{children}</Container>
    </section>
  );
}
