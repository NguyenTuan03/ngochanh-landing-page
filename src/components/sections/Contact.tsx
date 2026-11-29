import { ContactForm } from "@/components/sections/ContactForm";
import { SiteImage } from "@/components/ui/SiteImage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageSlot, SectionId } from "@/constants/enums";

const HEADING_ID = "contact-heading";

export function Contact() {
  return (
    <Section id={SectionId.Contact} labelledBy={HEADING_ID} className="grid gap-10 lg:grid-cols-2">
      <div>
        <SectionHeading
          id={HEADING_ID}
          eyebrow="Liên hệ"
          title="Bắt đầu công việc của bạn"
          description="Để lại thông tin, chúng tôi gọi lại tư vấn và báo giá."
          className="mb-7"
        />
        <ContactForm />
      </div>
      <SiteImage slot={ImageSlot.Contact} sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-[320px] rounded-2xl lg:min-h-[480px]" />
    </Section>
  );
}
