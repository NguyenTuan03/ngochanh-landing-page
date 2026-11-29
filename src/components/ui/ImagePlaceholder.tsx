import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  label: string;
  className?: string;
  onDark?: boolean;
}

// Khung ảnh tạm — thay bằng next/image khi có ảnh thật (giữ nguyên tỉ lệ để không bị CLS).
export function ImagePlaceholder({ label, className, onDark = false }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex flex-col items-center justify-center gap-2 p-4 text-center text-sm",
        onDark ? "bg-ink-card text-ink-faint" : "bg-fill text-muted",
        className,
      )}
    >
      <ImageIcon aria-hidden="true" className="size-6" />
      <span>{label}</span>
    </div>
  );
}
