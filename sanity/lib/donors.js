import { donorWall } from "@/lib/content/donors";
import { client } from "./client";
import { urlFor } from "./image";

const QUERY = `*[_type == "donor" && defined(name)] | order(coalesce(order, 9999) asc, _createdAt asc) { _id, name, logo }`;
const FALLBACK_NAME = "Sparsh donor partner";

/** Donors for the Our Donors wall and the home marquee: [{ id, name, logo? }]. Sanity first; the built-in list until
 *  any donor exists there. Refreshed at most once a minute. */
export async function getDonors() {
  const docs = await client.withConfig({ useCdn: false }).fetch(QUERY, {}, { next: { revalidate: 60, tags: ["donor"] } });
  if (!docs.length) return donorWall.items.map((d, i) => ({ id: `built-in-${i}`, name: d.name || FALLBACK_NAME, logo: d.logo }));
  return docs.map((d) => ({
    id: d._id,
    name: d.name || FALLBACK_NAME,
    logo: d.logo?.asset ? urlFor(d.logo).width(354).fit("max").auto("format").url() : undefined,
  }));
}
