import { SiteImage } from "@/components/ui/SiteImage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/constants/company";
import { HeadingAlign, ImageSlot, SectionId } from "@/constants/enums";

const HEADING_ID = "about-heading";
const IMAGE_CLASS = "rounded-2xl";
const IMAGE_SIZES = "(min-width: 768px) 33vw, 100vw";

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
          <SiteImage slot={ImageSlot.AboutMechanic} sizes={IMAGE_SIZES} className={`${IMAGE_CLASS} mb-4 aspect-[4/3]`} />
          <p className="leading-[1.7] text-muted">[Đội thợ nhiều năm kinh nghiệm với máy công trình các hãng.]</p>
        </div>
        <SiteImage slot={ImageSlot.AboutTeam} sizes={IMAGE_SIZES} className={`${IMAGE_CLASS} aspect-[4/3] md:aspect-[3/4]`} />
        <div>
          <SiteImage slot={ImageSlot.AboutSite} sizes={IMAGE_SIZES} className={`${IMAGE_CLASS} mb-4 aspect-[4/3]`} />
          <blockquote className="border-l-4 border-accent bg-accent-soft px-[18px] py-4 leading-[1.6] font-semibold">
            Cam kết: máy ít nằm chờ, công trình không trễ hẹn.
          </blockquote>
        </div>
      </div>
    </Section>
  );
}
