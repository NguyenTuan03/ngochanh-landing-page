import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { COMPANY } from "@/constants/company";
import { SectionId } from "@/constants/enums";
import { IMAGE_ASSETS } from "@/constants/images";
import { SERVICE_PAGES, findServicePage } from "@/constants/service-pages";
import { buildServicePageData } from "@/lib/structured-data";
import { getServicePath, toJsonLd } from "@/lib/utils";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const page = findServicePage((await params).slug);
  if (!page) return {};

  const path = getServicePath(page.slug);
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

export default async function ServicePageRoute({ params }: ServicePageProps) {
  const page = findServicePage((await params).slug);
  if (!page) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(buildServicePageData(page)) }} />
      <Header />
      <main id={SectionId.Main} tabIndex={-1} className="focus:outline-none">
        <ServiceDetail page={page} />
      </main>
      <Footer />
    </>
  );
}
