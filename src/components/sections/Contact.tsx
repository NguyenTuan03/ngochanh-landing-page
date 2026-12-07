import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LocationMap } from "@/components/ui/LocationMap";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/constants/company";
import { ButtonSize, ButtonVariant, SectionId } from "@/constants/enums";
import { getPhoneHref, getZaloUrl } from "@/lib/utils";

const HEADING_ID = "contact-heading";

export function Contact() {
  return (
    <Section id={SectionId.Contact} labelledBy={HEADING_ID} className="grid gap-10 lg:grid-cols-2">
      <div>
        <SectionHeading
          id={HEADING_ID}
          title="Liên hệ báo giá"
          description="Nhắn Zalo hoặc gọi điện với loại máy, tình trạng hỏng hoặc khối lượng thi công. Khảo sát miễn phí, báo giá trước khi làm."
          className="mb-7"
        />
        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href={getZaloUrl()} size={ButtonSize.Lg} className="font-bold" external>
            <MessageCircle aria-hidden="true" className="size-5" />
            Nhắn Zalo {COMPANY.zaloDisplay}
          </ButtonLink>
          <ButtonLink href={getPhoneHref(SectionId.Contact)} variant={ButtonVariant.Outline} size={ButtonSize.Lg}>
            <Phone aria-hidden="true" className="size-5" />
            Gọi {COMPANY.phoneDisplay}
          </ButtonLink>
        </div>
      </div>
      <LocationMap />
    </Section>
  );
}
