import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/constants/company";
import { HeadingAlign, SectionId } from "@/constants/enums";

const HEADING_ID = "about-heading";
const IMAGE_CLASS = "rounded-2xl";

export function About() {
  return (
    <Section id={SectionId.About} labelledBy={HEADING_ID}>
      <SectionHeading
        id={HEADING_ID}
        eyebrow="Về chúng tôi"
        title="Nền tảng vững từ xưởng sửa chữa đến công trường"
        description={`Hoạt động từ năm ${COMPANY.foundedYear} tại ${COMPANY.address.ward}, ${COMPANY.address.city}. Chúng tôi vừa giữ cho máy móc chạy ổn định, vừa trực tiếp đưa máy ra thi công.`}
        align={HeadingAlign.Center}
        className="mb-12"
      />

      <div className="grid items-end gap-6 md:grid-cols-3">
        <div>
          <ImagePlaceholder label="Ảnh: thợ kỹ thuật" className={`${IMAGE_CLASS} mb-4 aspect-[4/3]`} />
          <p className="leading-[1.7] text-muted">[Đội thợ nhiều năm kinh nghiệm với máy công trình các hãng.]</p>
        </div>
        <ImagePlaceholder label="Ảnh: đội ngũ tại công trường" className={`${IMAGE_CLASS} aspect-[4/3] md:aspect-[3/4]`} />
        <div>
          <ImagePlaceholder label="Ảnh: hố móng đang đào" className={`${IMAGE_CLASS} mb-4 aspect-[4/3]`} />
          <blockquote className="border-l-4 border-accent bg-accent-soft px-[18px] py-4 leading-[1.6] font-semibold">
            Cam kết: máy ít nằm chờ, công trình không trễ hẹn.
          </blockquote>
        </div>
      </div>
    </Section>
  );
}
