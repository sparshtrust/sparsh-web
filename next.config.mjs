const NOINDEX = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep everything but the live domain out of search engines (staging *.vercel.app, previews), and the Studio out everywhere.
  // Keep the host list in step with PRODUCTION_HOSTS in lib/site.js.
  async headers() {
    return [
      { source: "/:path*", missing: [{ type: "host", value: "(www\\.)?sparshtrust\\.org" }], headers: NOINDEX },
      { source: "/admin/:path*", headers: NOINDEX },
      { source: "/admin", headers: NOINDEX },
    ];
  },
  // The listing used to live at /initiatives during development; keep old links working
  async redirects() {
    return [
      { source: "/initiatives", destination: "/our-initiatives", permanent: true },
      { source: "/initiatives/:slug", destination: "/our-initiatives/:slug", permanent: true },
      // Misspelt slug, fixed to "distribution-drives"
      { source: "/our-initiatives/distrbution-drives", destination: "/our-initiatives/distribution-drives", permanent: true },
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