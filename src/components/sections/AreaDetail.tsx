import { CtaBand } from "@/components/sections/CtaBand";
import { DetailHero } from "@/components/sections/DetailHero";
import { Accordion } from "@/components/ui/Accordion";
import { LinkList } from "@/components/ui/LinkList";
import { LocationMap } from "@/components/ui/LocationMap";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceRows } from "@/components/ui/ServiceRows";
import { AREA_LINKS } from "@/constants/area-pages";
import { COMPANY, OPENING_HOURS_TEXT } from "@/constants/company";
import { Region, SectionTone } from "@/constants/enums";
import { SERVICE_LINKS } from "@/constants/service-pages";
import { getAreaPath } from "@/lib/utils";
import type { AreaPage, LinkItem, TextItem } from "@/types/content";

const JOBS_HEADING_ID = "area-jobs-heading";
const VISIT_HEADING_ID = "area-visit-heading";
const FAQ_HEADING_ID = "area-faq-heading";
const SERVICES_HEADING_ID = "area-services-heading";
const OTHER_AREAS_HEADING_ID = "area-other-heading";

interface AreaDetailProps {
  page: AreaPage;
}

function buildVisitFacts(page: AreaPage): TextItem[] {
  const facts: TextItem[] = [
    { title: "Phí đi lại", description: `Không tính phí di chuyển đến ${page.name}.` },
    { title: "Giờ làm việc", description: `${OPENING_HOURS_TEXT}. Máy hư gấp thì gọi để hẹn lịch.` },
  ];
  if (page.distanceKm > 0) {
    facts.unshift({ title: "Khoảng cách", description: `Khoảng ${page.distanceKm} km từ xưởng ở phường ${COMPANY.address.ward}.` });
  }
  if (!page.arrivalTime) return facts;
  return [...facts, { title: "Thợ có mặt", description: page.arrivalTime }];
}

export function AreaDetail({ page }: AreaDetailProps) {
  const faqItems: TextItem[] = page.faqs.map((faq) => ({ title: faq.question, description: faq.answer }));
  const otherAreas: LinkItem[] = AREA_LINKS.filter((link) => link.href !== getAreaPath(page.region));

  return (
    <>
      <DetailHero heading={page.heading} intro={page.intro} imageSlot={page.imageSlot} />

      <Section labelledBy={JOBS_HEADING_ID} className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading id={JOBS_HEADING_ID} title={page.jobsTitle} />
        <ServiceRows items={page.jobs} />
      </Section>

      <Section labelledBy={VISIT_HEADING_ID} tone={SectionTone.Stone} className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading id={VISIT_HEADING_ID} title={`Thợ đến ${page.name}`} />
        <div>
          <ServiceRows items={buildVisitFacts(page)} />
          {page.region === Region.NhaTrang && <LocationMap className="mt-10" />}
        </div>
      </Section>

      <Section labelledBy={FAQ_HEADING_ID} className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading id={FAQ_HEADING_ID} title="Câu hỏi thường gặp" />
        <Accordion items={faqItems} />
      </Section>

      <Section labelledBy={SERVICES_HEADING_ID} tone={SectionTone.Stone} className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading id={SERVICES_HEADING_ID} title={`Dịch vụ tại ${page.name}`} className="mb-6" />
          <LinkList items={SERVICE_LINKS} />
        </div>
        <div>
          <SectionHeading id={OTHER_AREAS_HEADING_ID} title="Khu vực khác" className="mb-6" />
          <LinkList items={otherAreas} className="grid sm:grid-cols-2 sm:gap-x-6" />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
