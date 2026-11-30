import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceRows } from "@/components/ui/ServiceRows";
import { SiteImage } from "@/components/ui/SiteImage";
import { COMPANY } from "@/constants/company";
import { SERVICE_AREAS } from "@/constants/content";
import { ButtonSize, ButtonVariant, HeadingTag, SectionId, SectionTone } from "@/constants/enums";
import { SERVICE_PAGES } from "@/constants/service-pages";
import { getFullAddress, getPhoneHref, getServicePath, toHash } from "@/lib/utils";
import type { ServicePage, TextItem } from "@/types/content";

const HEADING_ID = "service-heading";
const ITEMS_HEADING_ID = "service-items-heading";
const FAQ_HEADING_ID = "service-faq-heading";
const RELATED_HEADING_ID = "service-related-heading";

interface ServiceDetailProps {
  page: ServicePage;
}

export function ServiceDetail({ page }: ServiceDetailProps) {
  const faqItems: TextItem[] = page.faqs.map((faq) => ({ title: faq.question, description: faq.answer }));
  const relatedPages: ServicePage[] = SERVICE_PAGES.filter((other) => other.slug !== page.slug);

  return (
    <>
      <Section labelledBy={HEADING_ID} tone={SectionTone.Stone} className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-ink">Trang chủ</Link>
                <span aria-hidden="true"> /</span>
              </li>
              <li aria-current="page" className="text-ink">{page.heading}</li>
            </ol>
          </nav>
          <SectionHeading id={HEADING_ID} as={HeadingTag.H1} title={page.heading} description={page.intro} display />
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
          slot={page.imageSlot}
          sizes="(min-width: 1024px) 45vw, 100vw"
          priority
          className="aspect-4/3 rounded lg:col-span-5 lg:col-start-8"
        />
      </Section>

      <Section labelledBy={ITEMS_HEADING_ID} className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading id={ITEMS_HEADING_ID} title={page.itemsTitle} />
        <ServiceRows items={page.items} />
      </Section>

      <Section labelledBy={FAQ_HEADING_ID} tone={SectionTone.Stone} className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading id={FAQ_HEADING_ID} title="Câu hỏi thường gặp" />
        <Accordion items={faqItems} />
      </Section>

      <Section labelledBy={RELATED_HEADING_ID} className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading id={RELATED_HEADING_ID} title="Dịch vụ khác" className="mb-6" />
          <ul className="border-t border-line">
            {relatedPages.map((other) => (
              <li key={other.slug} className="border-b border-line">
                <Link href={getServicePath(other.slug)} className="flex min-h-14 items-center text-lg font-medium hover:underline">
                  {other.heading}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-6 text-[32px] leading-[1.15] font-semibold md:text-[44px]">Khu vực phục vụ</h2>
          <p className="leading-[1.7] text-muted">
            Xưởng tại {getFullAddress()}. Nhận việc ở {SERVICE_AREAS.join(", ")} và các xã lân cận trong tỉnh {COMPANY.address.province}.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
