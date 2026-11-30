import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { COMPANY } from "@/constants/company";
import { ButtonSize, ButtonVariant, HeadingTag, SectionId, SectionTone } from "@/constants/enums";
import type { ImageSlot } from "@/constants/enums";
import { getPhoneHref, toHash } from "@/lib/utils";

const HEADING_ID = "detail-heading";

interface DetailHeroProps {
  heading: string;
  intro: string;
  imageSlot: ImageSlot;
}

// Hero dùng chung cho trang dịch vụ và trang khu vực.
export function DetailHero({ heading, intro, imageSlot }: DetailHeroProps) {
  return (
    <Section labelledBy={HEADING_ID} tone={SectionTone.Stone} className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="hover:text-ink">Trang chủ</Link>
              <span aria-hidden="true"> /</span>
            </li>
            <li aria-current="page" className="text-ink">{heading}</li>
          </ol>
        </nav>
        <SectionHeading id={HEADING_ID} as={HeadingTag.H1} title={heading} description={intro} display />
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={getPhoneHref(SectionId.Contact)} size={ButtonSize.Lg} className="font-bold">
            Gọi {COMPANY.phoneDisplay}
          </ButtonLink>
          <ButtonLink href={toHash(SectionId.Contact)} variant={ButtonVariant.Outline} size={ButtonSize.Lg}>
            Gửi yêu cầu báo giá
          </ButtonLink>
        </div>
      </div>
      <SiteImage
        slot={imageSlot}
        sizes="(min-width: 1024px) 45vw, 100vw"
        priority
        className="aspect-4/3 rounded lg:col-span-5 lg:col-start-8"
      />
    </Section>
  );
}
