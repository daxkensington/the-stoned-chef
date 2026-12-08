import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.thestonedchef.ca" }],
        destination: "https://thestonedchef.ca/:path*",
        permanent: true,
      },
    ];
  },
  // Baseline browser security headers for every response. Deliberately no
  // Content-Security-Policy and no "payment" restriction here: the Square card
  // form loads third-party frames and scripts and must keep working.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon-192.png" }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d2xsxph8kpxj0f.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "files.manuscdn.com",
      },
    ],
  },
  serverExternalPackages: ["@neondatabase/serverless", "twilio"],
};

export default withSentryConfig(nextConfig, {
  org: "vakaygo",
  project: "stoned-chef",
  silent: !process.env.CI,
  tunnelRoute: "/monitoring",
});
