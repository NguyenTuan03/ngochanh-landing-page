import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Ảnh tối ưu được cache 30 ngày (mặc định chỉ 4 giờ). Đổi ảnh → đổi tên file để tránh cache cũ.
    minimumCacheTTL: 2_592_000,
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
