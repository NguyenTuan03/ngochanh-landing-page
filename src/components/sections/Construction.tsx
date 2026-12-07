import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { CONSTRUCTION_SERVICES } from "@/constants/content";
import { SectionId, ServicePageSlug } from "@/constants/enums";
import { getServicePath, toHash } from "@/lib/utils";

const HEADING_ID = "construction-heading";

export function Construction() {
  return (
    <Section id={SectionId.Construction} labelledBy={HEADING_ID}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading id={HEADING_ID} title="Thi công san lấp, đào đất bằng máy đào" />
        <div className="flex flex-wrap gap-6">
          <TextLink href={getServicePath(ServicePageSlug.Earthwork)}>Chi tiết thi công</TextLink>
          <TextLink href={toHash(SectionId.Contact)}>Khảo sát miễn phí</TextLink>
        </div>
      </div>
      <Accordion items={CONSTRUCTION_SERVICES} />
    </Section>
  );
}
