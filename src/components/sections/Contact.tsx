import { ContactForm } from "@/components/sections/ContactForm";
import { LocationMap } from "@/components/ui/LocationMap";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionId } from "@/constants/enums";

const HEADING_ID = "contact-heading";

export function Contact() {
  return (
    <Section id={SectionId.Contact} labelledBy={HEADING_ID} className="grid gap-10 lg:grid-cols-2">
      <div>
        <SectionHeading
          id={HEADING_ID}
          title="Gửi yêu cầu báo giá"
          description="Để lại số điện thoại và việc cần làm, chúng tôi gọi lại báo giá."
          className="mb-7"
        />
        <ContactForm />
      </div>
      <LocationMap />
    </Section>
  );
}
