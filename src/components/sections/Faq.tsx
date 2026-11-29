import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/constants/company";
import { FAQ_ITEMS } from "@/constants/content";
import { SectionId } from "@/constants/enums";
import { formatDateVi } from "@/lib/utils";
import type { TextItem } from "@/types/content";

const HEADING_ID = "faq-heading";

const FAQ_AS_TEXT: TextItem[] = FAQ_ITEMS.map((item) => ({
  title: item.question,
  description: item.answer,
}));

export function Faq() {
  return (
    <Section id={SectionId.Faq} labelledBy={HEADING_ID} className="grid gap-10 lg:grid-cols-[1fr_2fr]">
      <div>
        <SectionHeading id={HEADING_ID} eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" className="mb-4" />
        <p className="text-sm text-muted">
          Cập nhật lần cuối: <time dateTime={COMPANY.lastUpdated}>{formatDateVi(COMPANY.lastUpdated)}</time>
        </p>
      </div>
      <Accordion items={FAQ_AS_TEXT} />
    </Section>
  );
}
