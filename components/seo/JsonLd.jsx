import { siteConfig } from "@/lib/site";
import { getSeoData } from "@/sanity/lib/seo";
import { getSiteContact } from "@/sanity/lib/siteContact";

const Script = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;

/** Organisation + website details for search engines (rendered on the home page). Contact details and social profiles come
 *  from Site Settings in Studio; anything left empty is simply left out. */
export async function OrganizationJsonLd() {
  const { settings } = await getSeoData();
  const name = settings.siteName || siteConfig.name;
  const contact = await getSiteContact();
  const sameAs = [...new Set([...contact.socialLinks.map((s) => s.href), ...(settings.socialLinks || [])])];
  const org = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${siteConfig.url}/#organization`,
    name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.png`,
    description: settings.defaultSeo?.description || siteConfig.description,
    email: contact.email,
    ...(settings.phone && { telephone: settings.phone }),
    ...(settings.address && { address: { "@type": "PostalAddress", streetAddress: settings.address } }),
    ...(sameAs.length && { sameAs }),
  };
  const site = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name, publisher: { "@id": org["@id"] } };
  return (
    <>
      <Script data={org} />
      <Script data={site} />
    </>
  );
}

/** Breadcrumb trail (Home > ... > this page) so search results can show the page's place in the site. items: [{ name, path }] */
export function BreadcrumbJsonLd({ items }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${siteConfig.url}${it.path}` })),
  };
  return <Script data={data} />;
}
