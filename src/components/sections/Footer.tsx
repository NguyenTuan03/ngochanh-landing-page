import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/constants/company";
import { FOOTER_COLUMNS } from "@/constants/content";
import { getFullAddress } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-faint">
      <Container className="grid gap-8 pt-16 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo onDark className="mb-4" />
          <address className="text-sm leading-[1.7] not-italic">
            {COMPANY.legalName}
            <br />
            {getFullAddress()}
          </address>
        </div>
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title} className="text-sm leading-8">
            <h2 className="font-semibold text-white">{column.title}</h2>
            <ul>
              {column.lines.map((line) => (
                <li key={line.label}>
                  {line.href ? (
                    <a href={line.href} className="inline-flex min-h-11 items-center break-all hover:text-white">
                      {line.label}
                    </a>
                  ) : (
                    line.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="border-t border-ink-line pt-5 pb-24 text-[13px] sm:pb-5">
        © {COMPANY.lastUpdated.slice(0, 4)} {COMPANY.legalName} · MST {COMPANY.taxId}
      </Container>
    </footer>
  );
}
