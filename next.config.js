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
 *  - framer-motion inline styles ('unsafe-inline')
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
  { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
];

/** @type {import("next").NextConfig} */
const config = {
  allowedDevOrigins: ["vps-b4b3175e.tail2805e1.ts.net"],
  turbopack: {
    root: process.cwd(),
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
    ];
  },
};

export default config;
