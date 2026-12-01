import localFont from "next/font/local";

// Font tự host (subset Latin + tiếng Việt, từ google/fonts – giấy phép OFL, xem src/fonts/OFL-*.txt).
// next/font tạo font dự phòng có size-adjust → không xô bố cục (CLS) khi font tải xong.
export const fontSans = localFont({
  src: [
    { path: "../fonts/BeVietnamPro-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/BeVietnamPro-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/BeVietnamPro-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/BeVietnamPro-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-be-vietnam-pro",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

export const fontDisplay = localFont({
  src: [
    { path: "../fonts/BarlowCondensed-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/BarlowCondensed-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/BarlowCondensed-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
});
