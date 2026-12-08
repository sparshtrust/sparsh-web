import { siteConfig } from "@/lib/site";
import { getInitiativeSlugs } from "@/sanity/lib/initiatives";

export default async function sitemap() {
  const routes = ["", "/our-initiatives", "/our-story", "/our-team", "/our-donors", "/media-coverage", "/contact"];
  const initiatives = (await getInitiativeSlugs()).map((slug) => `/our-initiatives/${slug}`);
  return [...routes, ...initiatives].map((r) => ({ url: `${siteConfig.url}${r}`, lastModified: new Date() }));
}
