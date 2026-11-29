import type { TextItem } from "@/types/content";
import { cn } from "@/lib/utils";

interface ServiceRowsProps {
  items: TextItem[];
  onDark?: boolean;
  className?: string;
}

// Danh sách dạng hàng (tên | mô tả), thay cho lưới thẻ icon.
export function ServiceRows({ items, onDark = false, className }: ServiceRowsProps) {
  const lineClass = onDark ? "border-ink-line" : "border-ink/15";

  return (
    <ul className={cn("border-t", lineClass, className)}>
      {items.map((item) => (
        <li key={item.title} className={cn("grid gap-1 border-b py-4 sm:grid-cols-[160px_1fr] sm:gap-6", lineClass)}>
          <span className={cn("font-display text-xl font-bold uppercase", onDark ? "text-white" : "text-ink")}>{item.title}</span>
          <p className={cn("text-[15px] leading-relaxed", onDark ? "text-ink-soft" : "text-muted")}>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
