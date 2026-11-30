import Link from "next/link";
import type { LinkItem } from "@/types/content";
import { cn } from "@/lib/utils";

interface LinkListProps {
  items: LinkItem[];
  className?: string;
}

export function LinkList({ items, className }: LinkListProps) {
  return (
    <ul className={cn("border-t border-line", className)}>
      {items.map((item) => (
        <li key={item.href} className="border-b border-line">
          <Link href={item.href} className="flex min-h-14 items-center text-lg font-medium hover:underline">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
