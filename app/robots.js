import { headers } from "next/headers";
import { isProductionHost, siteConfig } from "@/lib/site";

// robots.txt depends on the address it is requested from:
// - sparshtrust.org: crawl everything except the Sanity Studio (/admin) and the API routes; points to the sitemap.
// - anywhere else (staging *.vercel.app, previews, localhost): crawl nothing.
// Pages on those addresses also send "X-Robots-Tag: noindex" (next.config.mjs), which keeps them out of search even if linked from elsewhere.
export default async function robots() {
  const host = (await headers()).get("host") || "";
  if (!isProductionHost(host)) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
