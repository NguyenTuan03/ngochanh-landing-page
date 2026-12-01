import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { ImageSlot } from "@/constants/enums";
import { IMAGE_ASSETS } from "@/constants/images";
import { cn } from "@/lib/utils";

interface SiteImageProps {
  slot: ImageSlot;
  className?: string;
  sizes: string;
  /** Ảnh LCP (hero): preload + fetchpriority=high, không lazy-load. */
  isLcp?: boolean;
  onDark?: boolean;
  showPlaceholder?: boolean;
}

function hasPublicFile(src: string): boolean {
  return existsSync(path.join(process.cwd(), "public", src));
}

// className phải đặt kích thước (aspect-* / min-h-* / absolute inset-0) vì ảnh dùng `fill`.
export function SiteImage({ slot, className, sizes, isLcp = false, onDark = false, showPlaceholder = true }: SiteImageProps) {
  const asset = IMAGE_ASSETS[slot];

  if (!hasPublicFile(asset.src)) {
    if (!showPlaceholder) return null;
    return <ImagePlaceholder label={asset.placeholder} className={className} onDark={onDark} />;
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        preload={isLcp}
        fetchPriority={isLcp ? "high" : "auto"}
        className="object-cover"
      />
    </div>
  );
}
