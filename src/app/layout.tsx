import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { IS_INDEXABLE } from "@/constants/app-env";
import { COMPANY } from "@/constants/company";
import { ImageSlot, SectionId } from "@/constants/enums";
import { IMAGE_ASSETS } from "@/constants/images";
import { toAnchor } from "@/lib/utils";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./globals.css";
import { ZaloButton } from "@/components/ui/ZaloButton";

const TITLE = `${COMPANY.brandName} – Sửa chữa máy công trình & thi công máy đào tại Nha Trang, Khánh Hòa`;

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: TITLE,
  description: COMPANY.description,
  keywords: ["sửa máy đào Nha Trang", "sửa máy ủi", "sửa xe lu", "thi công máy đào Khánh Hòa", "san lấp mặt bằng", "đào móng"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: COMPANY.legalName,
    title: TITLE,
    description: COMPANY.description,
    images: [{ url: IMAGE_ASSETS[ImageSlot.Hero].src, width: 2000, height: 1500, alt: IMAGE_ASSETS[ImageSlot.Hero].alt }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: IS_INDEXABLE, follow: IS_INDEXABLE },
};

export const viewport: Viewport = {
  themeColor: "#1b2326",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="vi" className="antialiased">
      <body>
        <a
          href={toAnchor(SectionId.Main)}
          className="sr-only z-50 rounded-md bg-accent px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Bỏ qua đến nội dung chính
        </a>
        {children}
        <ZaloButton />
      </body>
    </html>
  );
}
