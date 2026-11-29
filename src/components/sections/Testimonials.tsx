import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/constants/content";
import { HeadingAlign, SectionId, SectionTone } from "@/constants/enums";

const HEADING_ID = "testimonials-heading";

export function Testimonials() {
  return (
    <Section id={SectionId.Testimonials} labelledBy={HEADING_ID} tone={SectionTone.Stone}>
      <SectionHeading
        id={HEADING_ID}
        eyebrow="Khách hàng nói gì"
        title="Uy tín từ những công trình đã làm"
        align={HeadingAlign.Center}
        className="mb-10"
      />

      <ul className="grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((item, index) => (
          <li key={`${item.author}-${index}`}>
            <figure className="h-full rounded-[14px] border border-line-soft bg-white p-7">
              <blockquote className="mb-5 text-lg leading-[1.6]">“{item.quote}”</blockquote>
              <figcaption>
                <span className="block font-semibold">{item.author}</span>
                <span className="text-sm text-muted">{item.location}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
