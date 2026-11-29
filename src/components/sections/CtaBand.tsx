import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/constants/company";
import { ButtonSize, ButtonVariant, SectionId } from "@/constants/enums";
import { getPhoneHref } from "@/lib/utils";

const HEADING_ID = "cta-heading";

export function CtaBand() {
  return (
    <section aria-labelledby={HEADING_ID} className="bg-accent text-ink">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-16">
        <h2 id={HEADING_ID} className="max-w-[720px] font-display text-[36px] leading-none font-extrabold uppercase md:text-[48px]">
          Máy hỏng hay cần thi công? Gọi là có người đến.
        </h2>
        <ButtonLink href={getPhoneHref(SectionId.Contact)} variant={ButtonVariant.Dark} size={ButtonSize.Lg} className="font-bold">
          <Phone aria-hidden="true" className="size-5" />
          Gọi {COMPANY.phoneDisplay}
        </ButtonLink>
      </Container>
    </section>
  );
}
