import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceRows } from "@/components/ui/ServiceRows";
import { SiteImage } from "@/components/ui/SiteImage";
import { COMPANY } from "@/constants/company";
import { REPAIR_SERVICES } from "@/constants/content";
import { ImageSlot, SectionId, SectionTone, ServicePageSlug } from "@/constants/enums";
import { getPhoneHref, getServicePath } from "@/lib/utils";

const HEADING_ID = "repair-heading";

// services-list (taste-skill): danh sách dịch vụ cạnh một ảnh thật, không lưới thẻ icon.
export function Repair() {
  return (
    <Section id={SectionId.Repair} labelledBy={HEADING_ID} tone={SectionTone.Dark}>
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id={HEADING_ID}
            title="Sửa máy đào, máy ủi, xe lu"
            description="Sửa tại xưởng ở phường Nam Nha Trang hoặc mang đồ nghề đến tận công trình. Nhận cả máy xúc và xe tải công trình."
            onDark
            display
          />

          <ServiceRows items={REPAIR_SERVICES} onDark className="mt-10" />

          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-ink-soft">
            <a href={getServicePath(ServicePageSlug.ExcavatorRepair)} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
              Sửa máy đào
            </a>
            <a href={getServicePath(ServicePageSlug.DozerRollerRepair)} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
              Sửa máy ủi, xe lu
            </a>
          </p>

          <a
            href={getPhoneHref(SectionId.Contact)}
            className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent underline decoration-2 underline-offset-4 transition-colors hover:text-white"
          >
            Gọi thợ: {COMPANY.phoneDisplay}
          </a>
        </div>

        <SiteImage
          slot={ImageSlot.Repair}
          sizes="(min-width: 1024px) 50vw, 100vw"
          onDark
          className="aspect-4/3 rounded lg:col-span-6 lg:col-start-7 lg:aspect-4/5"
        />
      </div>
    </Section>
  );
}
