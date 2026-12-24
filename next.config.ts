import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  poweredByHeader: false,
  // Pictures are already web-sized; this avoids needing a paid image service on the host.
  images: { unoptimized: true },
  // Old school-site links. Pages that explained the programme in detail were taken down and now lead to the overview.
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "www.anvaddya.com" }], destination: "https://anvaddya.com/:path*", permanent: true },
      {
        source:
          "/:page(for-schools|faq)",
        destination: "/orbit/:page",
        permanent: true,
      },
      {
        source: "/:page(programme|curriculum|technology-and-domains|how-we-learn|student-outcomes|stream-choice|events)",
        destination: "/orbit",
        permanent: false,
      },
    ];
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
    ];

    // Only apply HSTS in production, never on localhost/dev
    if (!isDev) {
      securityHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains",
      });
    }

    // In development, strictly forbid browser caching of HTML, CSS, and JS chunks
    // so every normal refresh (F5) or direct navigation immediately loads fresh styles
    const noCacheHeaders = [
      { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0" },
      { key: "Pragma", value: "no-cache" },
      { key: "Expires", value: "0" },
    ];

    if (isDev) {
      return [
        {
          source: "/((?!_next|favicon.ico).*)",
          headers: [...securityHeaders, ...noCacheHeaders],
        },
      ];
    }

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
