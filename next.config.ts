import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  // Only public, non-sensitive assets; private portals and API responses retain their own cache policies.
  images: { minimumCacheTTL: 86400 },
  async headers() {
    return [
      { source: "/:asset(seven-color-mark-clear.png|dun-bradstreet.png|dun-bradstreet-clear.png|sourcing-center-logo.png|hero-china-port.jpg)", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/private-label-china", destination: "https://sourcing.center/private-label", statusCode: 301 },
      { source: "/knowledge/how-to-source-from-china-no-moq", destination: "https://sourcing.center/knowledge/how-to-source-from-china", statusCode: 301 },
      // Retired addresses Google still remembers.
      { source: "/no-moq-sourcing", destination: "https://sourcing.center/knowledge/how-to-source-from-china", statusCode: 301 },
      { source: "/china-product-sourcing", destination: "https://sourcing.center/services", statusCode: 301 },
      { source: "/factory-visits-china", destination: "https://sourcing.center/visit", statusCode: 301 },
      { source: "/sourcing-trip-china", destination: "https://sourcing.center/visit", statusCode: 301 },
      { source: "/knowledge/china-sourcing-trip-guide", destination: "https://sourcing.center/knowledge/factory-visit-xiamen-hosted-sourcing-trip", statusCode: 301 },
      { source: "/knowledge/nda-before-factories", destination: "https://sourcing.center/oem-odm", statusCode: 301 },
      { source: "/factory-partner", destination: "https://sourcing.center/factories/register", statusCode: 301 },
      { source: "/news/2026-10-01-ctee-scfi-second-weekly-drop-us-firm-europe-", destination: "https://sourcing.center/news/2026-10-01-ctee-scfi-second-weekly-drop-us-firm-europe-soft", statusCode: 301 },
      // Host consolidation: www → apex (covers public files middleware matcher skips).
      {
        source: "/",
        has: [{ type: "host", value: "www.sourcing.center" }],
        destination: "https://sourcing.center/",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sourcing.center" }],
        destination: "https://sourcing.center/:path*",
        statusCode: 301,
      },
      {
        source: "/",
        has: [{ type: "host", value: "sevencolor.online" }],
        destination: "https://sourcing.center/",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "sevencolor.online" }],
        destination: "https://sourcing.center/:path*",
        statusCode: 301,
      },
      {
        source: "/",
        has: [{ type: "host", value: "www.sevencolor.online" }],
        destination: "https://sourcing.center/",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sevencolor.online" }],
        destination: "https://sourcing.center/:path*",
        statusCode: 301,
      },
      { source: "/admin", destination: "/dashboard", permanent: false },
      { source: "/admin/:path*", destination: "/dashboard/:path*", permanent: false },
      { source: "/quality-inspection", destination: "/inspection", permanent: true },
      { source: "/qc", destination: "/inspection", permanent: true },
      { source: "/quote", destination: "/contact", permanent: true },
      { source: "/inspect", destination: "/inspection", permanent: true },
      { source: "/dropship", destination: "/dropshipping", permanent: true },
      { source: "/fba", destination: "/amazon-fba", permanent: true },
      { source: "/factory-website", destination: "/factory-growth", permanent: true },
      { source: "/china-sourcing-agent", destination: "/", permanent: true },
      { source: "/product-opportunities", destination: "/trending-products", permanent: true },
      {
        source: "/product-opportunities/:slug",
        destination: "/trending-products/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
