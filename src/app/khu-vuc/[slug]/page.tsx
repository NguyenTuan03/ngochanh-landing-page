import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaDetail } from "@/components/sections/AreaDetail";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { AREA_PAGES, findAreaPage } from "@/constants/area-pages";
import { COMPANY } from "@/constants/company";
import { SectionId } from "@/constants/enums";
import { IMAGE_ASSETS } from "@/constants/images";
import { buildAreaPageData } from "@/lib/structured-data";
import { getAreaPath, toJsonLd } from "@/lib/utils";

interface AreaPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return AREA_PAGES.map((page) => ({ slug: page.region }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const page = findAreaPage((await params).slug);
  if (!page) return {};

  const path = getAreaPath(page.region);
  const image = IMAGE_ASSETS[page.imageSlot];
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      url: path,
      siteName: COMPANY.legalName,
      title: page.metaTitle,
      description: page.metaDescription,
      images: [{ url: image.src, alt: image.alt }],
    },
  };
}

export default async function AreaPageRoute({ params }: AreaPageProps) {
  const page = findAreaPage((await params).slug);
  if (!page) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(buildAreaPageData(page)) }} />
      <Header />
      <main id={SectionId.Main} tabIndex={-1} className="focus:outline-none">
        <AreaDetail page={page} />
      </main>
      <Footer />
    </>
  );
}
