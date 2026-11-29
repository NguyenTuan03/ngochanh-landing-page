import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceRows } from "@/components/ui/ServiceRows";
import { CLIENT_GROUPS, SERVICE_AREAS } from "@/constants/content";
import { ButtonSize, ButtonVariant, SectionId, SectionTone } from "@/constants/enums";
import { toHash } from "@/lib/utils";

const HEADING_ID = "clients-heading";

function formatAreas(areas: string[]): string {
  const head = areas.slice(0, 3).join(", ");
  const tail = areas.slice(3).join(", ");
  return `Từ ${head} đến ${tail}.`;
}

export function Clients() {
  return (
    <Section id={SectionId.Clients} labelledBy={HEADING_ID} tone={SectionTone.Stone} className="grid gap-12 lg:grid-cols-2">
      <div>
        <SectionHeading
          id={HEADING_ID}
          title="Nhận việc cho nhà thầu, chủ đầu tư và hộ gia đình"
          description={formatAreas(SERVICE_AREAS)}
          className="mb-7"
        />
        <ButtonLink href={toHash(SectionId.Contact)} variant={ButtonVariant.Dark} size={ButtonSize.Lg}>
          Liên hệ hợp tác
        </ButtonLink>
      </div>

      <ServiceRows items={CLIENT_GROUPS} />
    </Section>
  );
}
