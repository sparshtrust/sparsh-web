import { siteConfig } from "./site";

// Use in every page: export const metadata = buildMetadata({ title, description, path })
export function buildMetadata({ title, description, path = "/", image, noIndex = false } = {}) {
  const desc = description || siteConfig.description;
  const img = image || siteConfig.ogImage;
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: title || siteConfig.name,
      description: desc,
      url: path,
      siteName: siteConfig.name,
      images: [{ url: img, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: title || siteConfig.name, description: desc, images: [img] },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}