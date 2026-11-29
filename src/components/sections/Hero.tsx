import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/constants/company";
import { HERO_STATS } from "@/constants/content";
import { SiteImage } from "@/components/ui/SiteImage";
import { ButtonSize, ButtonVariant, ImageSlot, SectionId } from "@/constants/enums";
import { getPhoneHref, toHash } from "@/lib/utils";

const HEADING_ID = "hero-heading";

export function Hero() {
  return (
    <section aria-labelledby={HEADING_ID} className="relative bg-ink text-white">
      <div className="absolute inset-0">
        <SiteImage slot={ImageSlot.Hero} sizes="100vw" priority showPlaceholder={false} className="size-full" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-ink/95 via-ink/75 to-ink/40" />

      <Container className="relative pt-20 pb-16 md:pt-[110px] md:pb-[72px]">
        <p className="mb-5 text-[13px] font-bold tracking-[3px] text-accent uppercase">
          {COMPANY.legalName} · {COMPANY.address.province}
        </p>
        <h1 id={HEADING_ID} className="mb-7 max-w-[960px] font-display text-[52px] leading-[0.95] font-extrabold uppercase sm:text-[68px] lg:text-[84px]">
          Máy chạy bền.
          <br />
          Công trình đúng tiến độ.
        </h1>
        <p className="mb-9 max-w-[620px] text-lg leading-[1.65] text-ink-soft">{COMPANY.description}</p>
        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href={toHash(SectionId.Contact)} size={ButtonSize.Lg} className="font-bold">
            Nhận báo giá
          </ButtonLink>
          <ButtonLink href={getPhoneHref(SectionId.Contact)} variant={ButtonVariant.OutlineOnDark} size={ButtonSize.Lg}>
            Gọi {COMPANY.phoneDisplay}
          </ButtonLink>
        </div>
      </Container>

      <div className="relative border-t border-ink-line">
        <ul className="mx-auto grid max-w-[1200px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <li key={stat} className="flex items-center gap-3 border-ink-line px-6 py-5 text-[15px] text-[#e3e6e7] sm:border-r sm:last:border-r-0">
              <span aria-hidden="true" className="size-2 flex-none bg-accent" />
              {stat}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
