import { Plus } from "lucide-react";
import type { TextItem } from "@/types/content";

interface AccordionProps {
  items: TextItem[];
}

export function Accordion({ items }: AccordionProps) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.title} className="group border-b border-line">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 py-6">
            <span className="text-lg font-medium md:text-xl">{item.title}</span>
            <Plus
              aria-hidden="true"
              className="size-6 flex-none stroke-[1.5] transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="mb-6 max-w-[760px] leading-[1.7] text-muted">{item.description}</p>
        </details>
      ))}
    </div>
  );
}
