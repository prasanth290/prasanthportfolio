import type { NextConfig } from "next";
import { OPTIMIZED_IMAGE_HOSTS } from "./src/lib/image-hosts";

// Browser security headers sent with every page and API response.
const SECURITY_HEADERS = [
  // Stops other sites from showing this site inside a frame (clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  // Browsers must not guess file types (stops uploaded files being run as scripts).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Send only the domain, not full URLs, when visitors click links to other sites.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site never needs camera, microphone or location access.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Only these hosts may be resized by the image optimizer (list in src/lib/image-hosts.ts). Allowing every
    // host ("**") lets anyone use the site as an image proxy.
    remotePatterns: OPTIMIZED_IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
  },
  async headers() {
    return [{ source: "/(.*)", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
