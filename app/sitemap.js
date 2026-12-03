import { siteConfig } from "@/lib/site";

export default function sitemap() {
  const routes = ["", "/our-story"];
  return routes.map((r) => ({ url: `${siteConfig.url}${r}`, lastModified: new Date() }));
}