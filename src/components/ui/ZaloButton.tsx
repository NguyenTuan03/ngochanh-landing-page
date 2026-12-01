import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { getZaloUrl } from "@/lib/utils";

export function ZaloButton() {
  return (
    <a
      href={getZaloUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Nhắn Zalo ${COMPANY.zaloDisplay}`}
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-14 items-center gap-2 rounded-full bg-zalo py-3 pr-5 pl-4 font-semibold text-white shadow-lg shadow-ink/25 transition-transform hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden className="size-6" strokeWidth={2.25} />
      <span>Zalo</span>
    </a>
  );
}
