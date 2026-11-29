import { ButtonLink } from "@/components/ui/ButtonLink";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
          eyebrow="Khách hàng"
          title="Đồng hành cùng công trình khắp Khánh Hòa"
          description={formatAreas(SERVICE_AREAS)}
          className="mb-7"
        />
        <ButtonLink href={toHash(SectionId.Contact)} variant={ButtonVariant.Dark} size={ButtonSize.Lg}>
          Liên hệ hợp tác
        </ButtonLink>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {CLIENT_GROUPS.map((item) => (
          <li key={item.title}>
            <FeatureCard item={item} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
