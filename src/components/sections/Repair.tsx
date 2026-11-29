import { FeatureCard } from "@/components/ui/FeatureCard";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REPAIR_SERVICES } from "@/constants/content";
import { SectionId, SectionTone } from "@/constants/enums";

const HEADING_ID = "repair-heading";

export function Repair() {
  return (
    <Section id={SectionId.Repair} labelledBy={HEADING_ID} tone={SectionTone.Dark}>
      <div className="mb-12 grid items-center gap-12 lg:grid-cols-2">
        <SectionHeading
          id={HEADING_ID}
          eyebrow="Sửa chữa xe cơ giới"
          title={
            <>
              Ít thời gian chết.
              <br />
              Nhiều giờ máy chạy.
            </>
          }
          description="Nhận sửa tại xưởng hoặc lưu động tận công trình cho máy đào, máy ủi, máy xúc, xe lu và xe tải công trình."
          onDark
          display
        />
        <ImagePlaceholder
          label="Ảnh: hàn, phục hồi chi tiết"
          onDark
          className="m-2.5 aspect-[16/10] rounded outline-2 outline-offset-[10px] outline-accent"
        />
      </div>

      <ul className="grid gap-px border border-ink-line bg-ink-line md:grid-cols-2 lg:grid-cols-3">
        {REPAIR_SERVICES.map((item) => (
          <li key={item.title}>
            <FeatureCard item={item} onDark />
          </li>
        ))}
      </ul>
    </Section>
  );
}
