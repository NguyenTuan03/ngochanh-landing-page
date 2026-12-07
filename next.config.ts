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
  async redirects() {
    return [
      // Xưởng không sửa máy ủi: trang cũ (đã được lập chỉ mục) chuyển về trang sửa máy đào.
      { source: "/dich-vu/sua-may-ui-xe-lu-khanh-hoa", destination: "/dich-vu/sua-may-dao-nha-trang", permanent: true },
      // Xưởng không còn phục vụ Vạn Ninh, Khánh Vĩnh, Khánh Sơn: chuyển về trang Nha Trang để không để lại trang lỗi.
      { source: "/khu-vuc/:area(van-ninh|khanh-vinh|khanh-son)", destination: "/khu-vuc/nha-trang", permanent: true },
    ];
  },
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
