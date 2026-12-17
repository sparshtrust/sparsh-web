import { client } from "./client";
import { urlFor } from "./image";

const QUERY = `{
  "settings": *[_type == "siteSettings"][0] { siteName, defaultSeo, email, phone, address, instagram, facebook, socialLinks },
  "pages": *[_type == "pageSeo" && defined(path)] { path, seo }
}`;

const share = (img) => (img?.asset ? urlFor(img).width(1200).height(630).fit("crop").auto("format").url() : undefined);

/** Site-wide settings plus the per-page SEO overrides (both edited in Studio). Never throws: if Sanity is unreachable the
 *  site simply uses its built-in text. Refreshed at most once a minute. */
export async function getSeoData() {
  try {
    const { settings, pages } = await client.withConfig({ useCdn: false }).fetch(QUERY, {}, { next: { revalidate: 60, tags: ["seo"] } });
    return { settings: settings || {}, pages: pages || [] };
  } catch {
    return { settings: {}, pages: [] };
  }
}

/** SEO from Studio for one fixed page: { page: {title, description, image, noIndex}, site: {name, description, image} }.
 *  "page" is that page's own Page SEO entry; "site" is the Site Settings default. Any field may be undefined. */
export async function getPageSeo(path) {
  const { settings, pages } = await getSeoData();
  const page = pages.find((p) => p.path === path)?.seo || {};
  const base = settings.defaultSeo || {};
  return {
    page: { title: page.title, description: page.description, image: share(page.ogImage), noIndex: Boolean(page.noIndex) },
    site: { name: settings.siteName, description: base.description, image: share(base.ogImage) },
  };
}
