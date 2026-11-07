import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/**", search: "?v=2" },
      { pathname: "/**", search: "?v=3" },
      { pathname: "/**", search: "?v=4" },
    ],
  },
  async headers() {
    return [
      {
        source: "/opengraph-image.:ext(png|jpg)",
        headers: [
          { key: "Content-Disposition", value: "inline" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
