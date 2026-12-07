import { siteConfig } from "@/lib/site";

export default function sitemap() {
  const routes = ["", "/our-story", "/our-team", "/our-donors", "/media-coverage", "/contact"];
  return routes.map((r) => ({ url: `${siteConfig.url}${r}`, lastModified: new Date() }));
}