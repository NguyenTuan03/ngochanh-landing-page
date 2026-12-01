import { MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { COMPANY, OPENING_HOURS_TEXT } from "@/constants/company";
import { ButtonVariant } from "@/constants/enums";
import { cn, getDirectionsUrl, getFullAddress, getMapEmbedUrl } from "@/lib/utils";

interface LocationMapProps {
  className?: string;
}

// Bản đồ xưởng + nút chỉ đường. iframe lazy để không làm chậm trang.
export function LocationMap({ className }: LocationMapProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <iframe
        src={getMapEmbedUrl()}
        title={`Bản đồ đường đến xưởng ${COMPANY.brandName}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="min-h-[320px] w-full flex-1 rounded-2xl border-0 bg-stone lg:min-h-[400px]"
      />
      <p className="flex items-start gap-2 leading-relaxed text-muted">
        <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-ink" />
        <span>{getFullAddress()}. Mở cửa {OPENING_HOURS_TEXT}.</span>
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={getDirectionsUrl()} external>
          Chỉ đường đến xưởng
        </ButtonLink>
        {COMPANY.mapsProfileUrl && (
          <ButtonLink href={COMPANY.mapsProfileUrl} variant={ButtonVariant.Outline} external>
            Xem trên Google Maps
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
