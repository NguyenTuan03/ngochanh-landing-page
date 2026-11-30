import { SiteImage } from "@/components/ui/SiteImage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/constants/company";
import { HeadingAlign, ImageSlot, SectionId } from "@/constants/enums";
import { getFullAddress } from "@/lib/utils";

const HEADING_ID = "about-heading";
const IMAGE_CLASS = "rounded-2xl";
const IMAGE_SIZES = "(min-width: 768px) 33vw, 100vw";

export function About() {
  return (
    <Section id={SectionId.About} labelledBy={HEADING_ID}>
      <SectionHeading
        id={HEADING_ID}
        title="Xưởng sửa máy và đội máy đào ở Nam Nha Trang"
        description={`Hoạt động từ năm ${COMPANY.foundedYear} tại ${getFullAddress()}. Nhận sửa máy công trình và đưa máy đi đào đắp quanh Nha Trang.`}
        align={HeadingAlign.Center}
        className="mb-12"
      />

      <div className="grid items-end gap-6 md:grid-cols-3">
        <div>
          <SiteImage slot={ImageSlot.AboutMechanic} sizes={IMAGE_SIZES} className={`${IMAGE_CLASS} mb-4 aspect-[4/3]`} />
        </div>
        <SiteImage slot={ImageSlot.AboutTeam} sizes={IMAGE_SIZES} className={`${IMAGE_CLASS} aspect-[4/3] md:aspect-[3/4]`} />
        <div>
          <SiteImage slot={ImageSlot.AboutSite} sizes={IMAGE_SIZES} className={`${IMAGE_CLASS} mb-4 aspect-[4/3]`} />
        </div>
      </div>
    </Section>
  );
}
