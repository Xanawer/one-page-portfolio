/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
await import("./src/env.js");

const isVercel = Boolean(process.env.VERCEL);

/**
 * Enforced Content-Security-Policy verified with zero violations across `/`,
 * Chat + Clerk, and `/offload`. Covers:
 *  - Clerk (production custom domain + preview/dev *.clerk.accounts.dev)
 *  - Cloudflare Turnstile (Clerk bot protection)
 *  - Vercel Analytics / Speed Insights
 *  - Inline JSON-LD, Next.js hydration scripts, and inlined Tailwind CSS
 */
const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://clerk.jameslimzz.me https://*.clerk.accounts.dev https://*.clerk.com https://challenges.cloudflare.com https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://clerk.jameslimzz.me https://*.clerk.accounts.dev https://*.clerk.com https://clerk-telemetry.com https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "worker-src 'self' blob:",
  "frame-src 'self' https://clerk.jameslimzz.me https://*.clerk.accounts.dev https://*.clerk.com https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://clerk.jameslimzz.me https://*.clerk.accounts.dev https://*.clerk.com",
  "frame-ancestors 'self'",
  ...(isVercel ? ["upgrade-insecure-requests"] : []),
];

const csp = `${cspDirectives.join("; ")};`;

// Static OAuth pages run zero JavaScript; enforce a zero-script CSP.
const offloadCsp = [
  "default-src 'self'",
  "script-src 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  ...(isVercel ? ["upgrade-insecure-requests"] : []),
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
  { key: "Content-Security-Policy", value: csp },
];

const LONG_CACHE = "public, max-age=604800, stale-while-revalidate=31536000";
const METADATA_CACHE = "public, max-age=3600, stale-while-revalidate=86400";
const OG_CACHE = "public, max-age=86400, stale-while-revalidate=604800";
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
        headers: [
          { key: "Cache-Control", value: METADATA_CACHE },
          { key: "Content-Security-Policy", value: offloadCsp },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
      {
        source: "/offload/privacy",
        headers: [
          { key: "Cache-Control", value: METADATA_CACHE },
          { key: "Content-Security-Policy", value: offloadCsp },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
      {
        source: "/offload/geist.woff2",
        headers: [{ key: "Cache-Control", value: IMMUTABLE_CACHE }],
      },
      {
        source: "/offload/:file(site\\.css|mark\\.svg|checkpoint\\.svg)",
        headers: [
          { key: "Cache-Control", value: LONG_CACHE },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
        ],
      },
      {
        source:
          "/:file(favicon\\.ico|mushroom_small\\.png|hutchinson\\.jpg|hutchinson2\\.jpg)",
        headers: [
          { key: "Cache-Control", value: LONG_CACHE },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
        ],
      },
      {
        source: "/:image(opengraph-image|twitter-image)",
        headers: [
          { key: "Cache-Control", value: OG_CACHE },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
        ],
      },
      {
        source: "/:meta(robots\\.txt|sitemap\\.xml|manifest\\.webmanifest)",
        headers: [{ key: "Cache-Control", value: METADATA_CACHE }],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
        ],
      },
    ];
  },
};

export default config;
