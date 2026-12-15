/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
await import("./src/env.js");

/**
 * Content-Security-Policy in Report-Only mode. It reports violations without
 * blocking anything, so it is safe to ship and tune before switching to an
 * enforced `Content-Security-Policy` header. Sources cover:
 *  - Clerk (auth widgets + API)
 *  - Vercel Analytics / Speed Insights
 *  - the inline JSON-LD <script> in layout.tsx ('unsafe-inline')
 *  - inline styles ('unsafe-inline')
 */
const cspReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.clerk.accounts.dev https://*.clerk.com https://challenges.cloudflare.com https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.clerk.accounts.dev https://*.clerk.com https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "worker-src 'self' blob:",
  "frame-src 'self' https://*.clerk.accounts.dev https://*.clerk.com https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
]
  .join("; ")
  .concat(";");

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
];

const LONG_CACHE = "public, max-age=604800, stale-while-revalidate=31536000";
const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";

/** @type {import("next").NextConfig} */
const config = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  allowedDevOrigins: ["vps-b4b3175e.tail2805e1.ts.net"],
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  experimental: {
    inlineCss: true,
    optimizePackageImports: ["lucide-react"],
  },
  // Static OAuth information pages, independent of the portfolio's React shell.
  async rewrites() {
    return [
      { source: "/offload", destination: "/offload/index.html" },
      { source: "/offload/privacy", destination: "/offload/privacy.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/ascii/:path*",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/offload",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
      {
        source: "/offload/privacy",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
      {
        source: "/offload/geist.woff2",
        headers: [{ key: "Cache-Control", value: IMMUTABLE_CACHE }],
      },
      {
        source: "/offload/:file(site\\.css|mark\\.svg|checkpoint\\.svg)",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/:file(favicon\\.ico|mushroom_small\\.png|hutchinson\\.jpg|hutchinson2\\.jpg)",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "private, no-store, max-age=0" }],
      },
    ];
  },
};

export default config;
