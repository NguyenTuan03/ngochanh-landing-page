import Link from "next/link";
import { Menu } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/constants/company";
import { NAV_ITEMS } from "@/constants/content";
import { ButtonVariant, SectionId } from "@/constants/enums";
import { getPhoneHref, toHash } from "@/lib/utils";

function NavLinks() {
  return NAV_ITEMS.map((item) => (
    <li key={item.id}>
      <a
        href={toHash(item.id)}
        className="flex min-h-11 items-center text-sm text-muted no-underline hover:text-ink"
      >
        {item.label}
      </a>
    </li>
  ));
}

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-stone">
      <Container className="flex items-center justify-between gap-4 py-2.5">
        <Link href="/" className="flex min-h-11 items-center font-display text-[22px] font-extrabold tracking-[1px] whitespace-nowrap text-ink no-underline sm:text-[26px]">
          {COMPANY.brandName.toUpperCase()}
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex gap-7">
            <NavLinks />
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:contents">
            <ButtonLink href={getPhoneHref(SectionId.Contact)} variant={ButtonVariant.Outline}>
              Gọi ngay
            </ButtonLink>
          </span>
          <ButtonLink href={toHash(SectionId.Contact)}>Nhận báo giá</ButtonLink>

          <details className="relative lg:hidden">
            <summary
              aria-label="Mở menu"
              className="flex size-11 cursor-pointer items-center justify-center rounded-md border border-line"
            >
              <Menu aria-hidden="true" className="size-5" />
            </summary>
            <nav
              aria-label="Điều hướng di động"
              className="absolute right-0 mt-2 w-56 rounded-lg border border-line bg-white px-4 py-2 shadow-lg"
            >
              <ul>
                <NavLinks />
              </ul>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
