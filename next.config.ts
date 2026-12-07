import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/*
 * Cache Components is intentionally OFF: every page is static and OpenNext for Cloudflare
 * does not fully support Cache Components yet. Pages are prerendered at build time.
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const staging = process.env.NEXT_PUBLIC_SITE_ENV === "staging";
    return [
      {
        source: "/:path*",
        headers: [
          ...securityHeaders,
          ...(staging ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.tecnologiaskale.com" }],
        destination: "https://tecnologiaskale.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

// Gives `next dev` access to Cloudflare bindings defined in wrangler.jsonc.
initOpenNextCloudflareForDev();
