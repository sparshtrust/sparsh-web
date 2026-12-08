// The live site. Canonical links, the sitemap and llms.txt always point here, whichever address the page is served from.
export const PRODUCTION_URL = "https://sparshtrust.org";

// Only these hosts may be crawled; every other address (the *.vercel.app staging link, branch previews, localhost) is kept out of search.
export const PRODUCTION_HOSTS = ["sparshtrust.org", "www.sparshtrust.org"];
export const isProductionHost = (host = "") => PRODUCTION_HOSTS.includes(host.toLowerCase().split(":")[0]);

export const siteConfig = {
  name: "Sparsh",
  url: process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL,
  description: "Sparsh",
  ogImage: "/og-default.jpg",
};
