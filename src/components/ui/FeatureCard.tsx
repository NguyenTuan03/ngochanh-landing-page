import { cn } from "@/lib/utils";
import type { FeatureItem } from "@/types/content";

interface FeatureCardProps {
  item: FeatureItem;
  onDark?: boolean;
}

export function FeatureCard({ item, onDark = false }: FeatureCardProps) {
  const Icon = item.icon;

  return (
    <article
      className={cn(
        "h-full",
        onDark ? "bg-ink p-7" : "rounded-[14px] border border-line-soft bg-white p-6",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mb-4 flex size-10 items-center justify-center",
          onDark ? "text-accent" : "rounded-lg bg-accent text-ink",
        )}
      >
        <Icon className={onDark ? "size-7" : "size-5"} strokeWidth={onDark ? 1.75 : 2} />
      </span>
      <h3 className={cn("mb-2 font-semibold", onDark ? "text-[19px]" : "text-lg")}>{item.title}</h3>
      <p className={cn("leading-[1.6]", onDark ? "text-[15px] text-ink-faint" : "text-sm text-muted")}>
        {item.description}
      </p>
    </article>
  );
}
