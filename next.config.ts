import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [  // برای Next.js 13 و بالاتر (روش جدید)
      {
        protocol: 'https',
        hostname: '**',  // هر دامنه‌ای قبول کن (برای همه URLها)
      },
      // یا مشخص کنید:
      {
        protocol: 'https',
        hostname: 'api.example.com',
        pathname: '/images/**',
      },
    ],
  },
};


export default nextConfig;
