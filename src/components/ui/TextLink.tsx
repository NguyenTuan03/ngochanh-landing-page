import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface TextLinkProps {
  href: string;
  children: ReactNode;
}

export function TextLink({ href, children }: TextLinkProps) {
  return (
    <a
      href={href}
      className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-ink underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
