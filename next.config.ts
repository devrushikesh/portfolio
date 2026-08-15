import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Allow the preview platform's hostnames to reach the dev server. */
  allowedDevOrigins: ["*.monkeycode-ai.live", ".monkeycode-ai.live"],
  /* Hide the on-screen Next.js dev indicator (dev-only). */
  devIndicators: false,
};

export default nextConfig;
