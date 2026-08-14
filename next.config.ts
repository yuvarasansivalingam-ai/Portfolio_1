import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Next.js 16 restricts optimizer quality to [75] by default; the
    // certificate lightbox requests a higher quality (95) so zoomed-in
    // text stays legible, so it needs to be explicitly allowed here.
    qualities: [75, 95, 100],
  },
};

export default nextConfig;
