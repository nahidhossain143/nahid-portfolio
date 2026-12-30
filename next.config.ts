import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/resume.pdf", destination: "/resumes/Md_Nahid_Hossain_General.pdf", permanent: true },
      { source: "/cv/Md_Nahid_Hossain_CV.pdf", destination: "/resumes/Md_Nahid_Hossain_General.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
