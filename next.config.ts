import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Por defecto es 1 MB y los formularios con fotos fallaban. Vercel corta en 4,5 MB.
      bodySizeLimit: "4.5mb",
    },
  },
};

export default nextConfig;
