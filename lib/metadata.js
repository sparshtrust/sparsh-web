import { getPageSeo } from "@/sanity/lib/seo";
import { siteConfig } from "./site";

// Use in every page: export const generateMetadata = () => buildMetadata({ title, description, path })
// Text typed in Studio (Page SEO for fixed pages, the SEO tab for initiatives) wins over what the page passes in;
// then Site Settings' default; then the built-in text. The share image (thumbnail) follows the same order.
export async function buildMetadata({ title, description, path = "/", image, noIndex = false } = {}) {
  const { page, site } = await getPageSeo(path);
  const name = site.name || siteConfig.name;
  const pageTitle = page.title || title;
  const desc = page.description || description || site.description || siteConfig.description;
  const img = page.image || image || site.image || siteConfig.ogImage;
  return {
    // "absolute": page titles already carry the site name, so the layout's "| Sparsh" suffix is not added a second time
    title: { absolute: pageTitle || name },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: pageTitle || name,
      description: desc,
      url: path,
      siteName: name,
      images: [{ url: img, width: 1200, height: 630, alt: pageTitle || name }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: pageTitle || name, description: desc, images: [img] },
    robots: noIndex || page.noIndex ? { index: false, follow: false } : undefined,
  };
}
