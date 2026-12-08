import { siteConfig } from "@/lib/site";
import { getInitiativeSlugs } from "@/sanity/lib/initiatives";

// Public pages only (no /admin, no API). URLs always use the live address. Refreshed with the initiatives list (at most once a minute).
export default async function sitemap() {
  const pages = [
    { path: "", priority: 1 },
    { path: "/our-initiatives", priority: 0.9 },
    { path: "/our-story", priority: 0.8 },
    { path: "/our-team", priority: 0.6 },
    { path: "/our-donors", priority: 0.6 },
    { path: "/media-coverage", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms-and-conditions", priority: 0.3 },
  ];
  const initiatives = (await getInitiativeSlugs()).map((slug) => ({ path: `/our-initiatives/${slug}`, priority: 0.7 }));
  return [...pages, ...initiatives].map(({ path, priority }) => ({ url: `${siteConfig.url}${path}`, priority }));
}
