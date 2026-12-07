import { CtaBand } from "@/components/sections/CtaBand";
import { DetailHero } from "@/components/sections/DetailHero";
import { Accordion } from "@/components/ui/Accordion";
import { LinkList } from "@/components/ui/LinkList";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceRows } from "@/components/ui/ServiceRows";
import { AREA_LINKS } from "@/constants/area-pages";
import { SERVICE_LINKS } from "@/constants/service-pages";
import { SectionTone } from "@/constants/enums";
import { getFullAddress, getServicePath } from "@/lib/utils";
import type { LinkItem, ServicePage, TextItem } from "@/types/content";

const ITEMS_HEADING_ID = "service-items-heading";
const FAQ_HEADING_ID = "service-faq-heading";
const RELATED_HEADING_ID = "service-related-heading";
const AREAS_HEADING_ID = "service-areas-heading";

interface ServiceDetailProps {
  page: ServicePage;
}

export function ServiceDetail({ page }: ServiceDetailProps) {
  const faqItems: TextItem[] = page.faqs.map((faq) => ({ title: faq.question, description: faq.answer }));
  const relatedLinks: LinkItem[] = SERVICE_LINKS.filter((link) => link.href !== getServicePath(page.slug));

  return (
    <>
      <DetailHero heading={page.heading} intro={page.intro} imageSlot={page.imageSlot} />

      <Section labelledBy={ITEMS_HEADING_ID} className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading id={ITEMS_HEADING_ID} title={page.itemsTitle} />
        <ServiceRows items={page.items} />
      </Section>

      <Section labelledBy={FAQ_HEADING_ID} tone={SectionTone.Stone} className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading id={FAQ_HEADING_ID} title="Câu hỏi thường gặp" />
        <Accordion items={faqItems} />
      </Section>

      <Section labelledBy={RELATED_HEADING_ID} className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading id={RELATED_HEADING_ID} title="Dịch vụ khác" className="mb-6" />
          <LinkList items={relatedLinks} />
        </div>
        <div>
          <SectionHeading
            id={AREAS_HEADING_ID}
            title="Khu vực phục vụ"
            description={`Xưởng tại ${getFullAddress()}. Thợ đến tận nơi ở các khu vực phục vụ, không tính phí di chuyển.`}
            className="mb-6"
          />
          <LinkList items={AREA_LINKS} className="grid sm:grid-cols-2 sm:gap-x-6" />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
