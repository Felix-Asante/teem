import type { NextConfig } from "next";

// ARCHITECTURE §9. Images may come from the R2 public domain; uploads go to the R2 API domain (§6.7).
// shortcut: 'unsafe-inline' scripts, because static pages can't carry per-request nonces; external
// scripts are still blocked. Revisit if a page ever renders untrusted HTML (none does today).
const r2Public = process.env.R2_PUBLIC_BASE_URL ?? "";
const r2Api = process.env.R2_ACCOUNT_ID ? `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com` : "";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${r2Public}`,
  "font-src 'self'",
  `connect-src 'self' ${r2Api}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // The card renderer reads its fonts from disk; make sure deploys include them.
  outputFileTracingIncludes: {
    "/api/card/**": ["./src/features/card/render/fonts/*.ttf"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
