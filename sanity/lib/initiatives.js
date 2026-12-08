import { initiatives as builtIn } from "@/lib/content/initiatives";
import { typeLabel } from "@/lib/initiative-options";
import { client } from "./client";
import { urlFor } from "./image";

const FIELDS = `"id": _id, "slug": slug.current, title, cardTitle, region, projectType, status, showOnHome, highlight, image`;
const BASE = `_type == "initiative" && defined(slug.current) && defined(image.asset)`;
const ORDER = `order(coalesce(order, 9999) asc, _createdAt asc)`;

// How many cards the home carousel shows when nobody has ticked "Show on home page" yet.
const HOME_DEFAULT_COUNT = 8;

const fetchDocs = (query) => client.withConfig({ useCdn: false }).fetch(query, {}, { next: { revalidate: 60, tags: ["initiative"] } });

/** Turns a Sanity document (or a built-in placeholder) into the shape both card types use. */
function toCard({ image, lines, crop, ...doc }, i) {
  const builtInImage = typeof image === "string";
  return {
    id: doc.id || `${doc.slug}-${i}`,
    slug: doc.slug,
    title: doc.title,
    cardTitle: doc.cardTitle || lines?.join("\n") || "",
    region: doc.region,
    projectType: doc.projectType || "human-welfare",
    typeLabel: typeLabel(doc.projectType || "human-welfare"),
    status: doc.status || "ongoing",
    highlight: Boolean(doc.highlight),
    pin: doc.pin,
    crop: builtInImage ? crop : undefined,
    imageUrl: builtInImage ? image : urlFor(image).width(1088).height(1120).fit("crop").auto("format").url(),
    imageAlt: builtInImage ? "" : image.alt || "",
  };
}

/** Cards for the home carousel: the ones marked "Show on home page" (or the first few, until any are marked). Refreshed at most once a minute. */
export async function getHomeInitiatives() {
  const docs = await fetchDocs(`*[${BASE}] | ${ORDER} { ${FIELDS} }`);
  if (!docs.length) return builtIn.map(toCard);
  const picked = docs.filter((d) => d.showOnHome);
  return (picked.length ? picked : docs.slice(0, HOME_DEFAULT_COUNT)).map(toCard);
}

/** Every initiative for the /initiatives listing (filters run in the browser). Refreshed at most once a minute. */
export async function getAllInitiatives() {
  const docs = await fetchDocs(`*[${BASE}] | ${ORDER} { ${FIELDS} }`);
  if (docs.length) return docs.map(toCard);
  // Placeholders: one card per initiative (the home list repeats Vrindavan)
  const seen = new Set();
  return builtIn.filter((d) => !seen.has(d.slug) && seen.add(d.slug)).map(toCard);
}

const DETAIL_QUERY = `*[${BASE} && slug.current == $slug][0] {
  ${FIELDS}, objective, sections[]{ _key, heading, body },
  gallery[defined(asset)]{ _key, alt, asset, crop, hotspot, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height },
  seo { title, description, noIndex, ogImage }
}`;

/** One initiative for its details page, or null. Refreshed at most once a minute. */
export async function getInitiative(slug) {
  const doc = await client.withConfig({ useCdn: false }).fetch(DETAIL_QUERY, { slug }, { next: { revalidate: 60, tags: ["initiative"] } });
  if (!doc) return null;
  const card = toCard(doc, 0);
  return {
    ...card,
    coverUrl: urlFor(doc.image).width(1600).auto("format").url(),
    coverW: 1600,
    coverH: 1000,
    objective: doc.objective || "",
    sections: doc.sections || [],
    gallery: (doc.gallery || []).map((g) => ({
      key: g._key,
      src: urlFor(g).width(1200).auto("format").url(),
      w: g.w || 1200,
      h: g.h || 900,
      alt: g.alt || doc.title,
    })),
    seo: {
      title: doc.seo?.title,
      description: doc.seo?.description,
      noIndex: Boolean(doc.seo?.noIndex),
      image: urlFor(doc.seo?.ogImage?.asset ? doc.seo.ogImage : doc.image).width(1200).height(630).fit("crop").url(),
    },
  };
}

/** Slugs of every initiative (details pages built ahead of time + sitemap). */
export async function getInitiativeSlugs() {
  return (await getAllInitiatives()).map((i) => i.slug);
}
