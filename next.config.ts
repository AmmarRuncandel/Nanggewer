import type { NextConfig } from "next";

const alamatSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Foto yang diunggah admin disimpan di Supabase Storage.
    remotePatterns: alamatSupabase ? [new URL("/storage/v1/object/public/**", alamatSupabase)] : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
