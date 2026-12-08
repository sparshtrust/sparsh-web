/** @type {import('next').NextConfig} */
const nextConfig = {
  // The listing used to live at /initiatives during development; keep old links working
  async redirects() {
    return [
      { source: "/initiatives", destination: "/our-initiatives", permanent: true },
      { source: "/initiatives/:slug", destination: "/our-initiatives/:slug", permanent: true },
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90], // 90 is used where sharpness matters (e.g. founder cards)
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