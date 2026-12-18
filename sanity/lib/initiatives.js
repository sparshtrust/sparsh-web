import { initiatives as builtIn } from "@/lib/content/initiatives";
import { typeLabel } from "@/lib/initiative-options";
import { client } from "./client";
import { urlFor } from "./image";

const FIELDS = `"id": _id, "slug": slug.current, title, cardTitle, region, projectType, status, showOnHome, image`;
const BASE = `_type == "initiative" && defined(slug.current) && defined(image.asset)`;
const ORDER = `order(coalesce(order, 9999) asc, _createdAt asc)`;

// What the home carousel shows when nobody has ticked "Show on home page": the first few of each project type
// (in display order), alternating human / animal so both kinds appear as the carousel moves.
const HOME_DEFAULT_MIX = { "human-welfare": 4, "animal-welfare": 3 };

function defaultHomeMix(docs) {
  const groups = Object.entries(HOME_DEFAULT_MIX).map(([type, count]) => docs.filter((d) => (d.projectType || "human-welfare") === type).slice(0, count));
  const mixed = [];
  for (let i = 0; groups.some((g) => i < g.length); i++) groups.forEach((g) => g[i] && mixed.push(g[i]));
  return mixed;
}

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
    crop: builtInImage ? crop : undefined,
    imageUrl: builtInImage ? image : urlFor(image).width(1088).height(1120).fit("crop").auto("format").url(),
    imageAlt: builtInImage ? "" : image.alt || "",
  };
}

/** Cards for the home carousel: ongoing initiatives only (completed ones stay on the listing page). Of those, the ones
 *  marked "Show on home page" (in display order), or, until any are marked, 4 human welfare + 3 animal welfare.
 *  Refreshed at most once a minute. */
export async function getHomeInitiatives() {
  const docs = (await fetchDocs(`*[${BASE}] | ${ORDER} { ${FIELDS} }`)).filter((d) => (d.status || "ongoing") === "ongoing");
  if (!docs.length) return builtIn.filter((d) => d.status === "ongoing").map(toCard);
  const picked = docs.filter((d) => d.showOnHome);
  return (picked.length ? picked : defaultHomeMix(docs)).map(toCard);
}

/** Every initiative for the /initiatives listing (filters run in the browser). Refreshed at most once a minute. */
export async function getAllInitiatives() {
  const docs = await fetchDocs(`*[${BASE}] | ${ORDER} { ${FIELDS} }`);
  if (docs.length) return docs.map(toCard);
  // Placeholders: one card per initiative (the home list repeats Vrindavan)
  const seen = new Set();
  return builtIn.filter((d) => !seen.has(d.slug) && seen.add(d.slug)).map(toCard);
}

const PHOTO = `_key, alt, asset, crop, hotspot, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height`;

const BLOCKS = `[]{ ..., _type == "storyPhotos" => { "images": images[defined(asset)]{ ${PHOTO} } } }`;

const DETAIL_QUERY = `*[${BASE} && slug.current == $slug][0] {
  ${FIELDS}, heroImage, heroFocus{x,y}, focus, focusTags, objective, "objectiveText": pt::text(objectiveBlocks), objectiveBlocks${BLOCKS}, whyBlocks${BLOCKS}, whatBlocks${BLOCKS}, outcomeBlocks${BLOCKS}, videoPoster, "video": video.asset->url,
  sections[]{ _key, heading, body, content${BLOCKS} },
  gallery[defined(asset)]{ ${PHOTO} },
  seo { title, description, noIndex, ogImage }
}`;

/** A Sanity photo -> { src, alt, position } (position keeps the editor's hotspot in view inside cropped frames). */
function toPhoto(g, title) {
  return {
    key: g._key,
    src: urlFor(g).width(1600).auto("format").url(),
    w: g.w || 1600,
    h: g.h || 1200,
    alt: g.alt || title,
    position: g.hotspot ? `${(g.hotspot.x * 100).toFixed(1)}% ${(g.hotspot.y * 100).toFixed(1)}%` : undefined,
  };
}

// The four fixed sections of the details page: label, Sanity field, and the older heading each one replaces
const MAIN = [
  { key: "objective", label: "Objective", field: "objectiveBlocks", match: /^objective/i },
  { key: "why", label: "Why did we do it?", field: "whyBlocks", match: /^why/i },
  { key: "what", label: "What did we do?", field: "whatBlocks", match: /^what/i },
  { key: "outcome", label: "Outcome", field: "outcomeBlocks", match: /^outcome/i },
];

/**
 * Story rows for the details page: [{ key, label, blocks }], blocks being
 * { type: "lead" | "text" | "photos" | "quote" | "stats", ... }.
 * Also returns `photos`: every photo on the page in order (the viewer steps through these), each block photo carrying its `index`.
 * Sections without Content blocks (imported ones) show their Text with the next two gallery photos.
 */
function buildStory(doc) {
  const photos = [];
  const add = (g) => {
    const p = { ...toPhoto(g, doc.title), index: photos.length };
    photos.push(p);
    return p;
  };
  const spare = [...(doc.gallery || [])];
  const rows = [];

  // Content blocks -> page blocks. Empty blocks (a title with no text, no photos ...) are skipped.
  const fromContent = (content) => {
    const blocks = [];
    for (const b of content || []) {
      if (b._type === "storyLead" && b.text) blocks.push({ key: b._key, type: "lead", text: b.text });
      else if (b._type === "storyText" && b.body?.length) blocks.push({ key: b._key, type: "text", body: b.body });
      else if (b._type === "storyQuote" && b.body?.length) blocks.push({ key: b._key, type: "quote", body: b.body });
      else if (b._type === "storyStats" && b.items?.length) blocks.push({ key: b._key, type: "stats", items: b.items.map((i) => ({ key: i._key, value: i.value, title: i.title, text: i.text })) });
      else if (b._type === "storyPhotos" && b.images?.length) blocks.push({ key: b._key, type: "photos", shape: b.shape || "wide", images: b.images.map(add) });
    }
    return blocks;
  };

  // An entry of "More sections" (blocks, or the older simple Text with two gallery photos)
  const fromSection = (s) => {
    const blocks = fromContent(s.content);
    if (s.content?.length) {
      // The simple "Text" field is not dropped when blocks exist: with no Text block, it follows the Title (or leads the row)
      if (s.body?.length && !blocks.some((b) => b.type === "text")) {
        const at = blocks[0]?.type === "lead" ? 1 : 0;
        blocks.splice(at, 0, { key: `${s._key}-text`, type: "text", body: s.body });
      }
    } else {
      if (s.body?.length) blocks.push({ key: `${s._key}-text`, type: "text", body: s.body });
      const pair = spare.splice(0, 2);
      if (pair.length) blocks.push({ key: `${s._key}-photos`, type: "photos", shape: "wide", images: pair.map(add) });
    }
    return blocks;
  };

  // The four main sections come first, in this order. A section's own blocks win; otherwise an older entry
  // (the plain Objective text, or a "More sections" entry labelled the same) fills its place. Empty = not shown.
  const extra = [...(doc.sections || [])];
  for (const m of MAIN) {
    const at = extra.findIndex((s) => m.match.test((s.heading || "").trim()));
    const older = at >= 0 ? extra.splice(at, 1)[0] : null;
    let blocks = fromContent(doc[m.field]);
    if (!blocks.length && m.key === "objective" && doc.objective) blocks = [{ key: "objective", type: "text", body: [{ _type: "block", _key: "objective", style: "normal", markDefs: [], children: [{ _type: "span", _key: "objective-text", marks: [], text: doc.objective }] }] }];
    if (!blocks.length && older) blocks = fromSection(older);
    if (blocks.length) rows.push({ key: m.key, label: m.label, blocks });
  }

  // Any extra sections, in the order entered
  for (const s of extra) {
    const blocks = fromSection(s);
    if (blocks.length) rows.push({ key: s._key, label: s.heading, blocks });
  }

  // Gallery photos not placed in a row can still be browsed in the photo viewer
  const rest = spare.map(add);
  return { rows, photos, posterPhoto: rest[0] || photos[0] };
}

/** CSS object-position for the banner: the editor's "Banner focus area" wins, else the image hotspot, else center. */
function heroPosition(hotspot, focus) {
  const x = focus?.x ?? (hotspot ? hotspot.x * 100 : 50);
  const y = focus?.y ?? (hotspot ? hotspot.y * 100 : 50);
  return `${x.toFixed(1)}% ${y.toFixed(1)}%`;
}

/** Banner focus tags: the Focus tags list, then the old single Focus tag; trimmed, blanks and repeats (any case) dropped. */
function focusTags(doc) {
  const seen = new Set();
  const out = [];
  for (const raw of [...(doc.focusTags || []), doc.focus]) {
    const t = typeof raw === "string" ? raw.trim().replace(/\s+/g, " ") : "";
    if (!t || seen.has(t.toLowerCase())) continue;
    seen.add(t.toLowerCase());
    out.push(t);
  }
  return out;
}

/** One initiative for its details page, or null. Refreshed at most once a minute. */
export async function getInitiative(slug) {
  const doc = await client.withConfig({ useCdn: false }).fetch(DETAIL_QUERY, { slug }, { next: { revalidate: 60, tags: ["initiative"] } });
  if (!doc) return null;
  const card = toCard(doc, 0);
  const { rows, photos, posterPhoto } = buildStory(doc);
  const hero = doc.heroImage?.asset ? doc.heroImage : doc.image;
  return {
    ...card,
    focusTags: focusTags(doc),
    heroUrl: urlFor(hero).width(2400).auto("format").url(),
    heroPosition: heroPosition(hero.hotspot, doc.heroFocus),
    objective: doc.objectiveText?.split("\n")[0] || doc.objective || "",
    rows,
    photos,
    video: doc.video || null,
    poster: doc.videoPoster?.asset ? { src: urlFor(doc.videoPoster).width(1800).auto("format").url(), position: undefined } : posterPhoto || null,
    seo: {
      title: doc.seo?.title,
      description: doc.seo?.description,
      noIndex: Boolean(doc.seo?.noIndex),
      image: urlFor(doc.seo?.ogImage?.asset ? doc.seo.ogImage : doc.image).width(1200).height(630).fit("crop").url(),
    },
  };
}

/** Up to `count` other initiatives for "Explore more": same project type first, then the rest, in display order. */
export async function getRelatedInitiatives(item, count = 4) {
  const others = (await getAllInitiatives()).filter((i) => i.slug !== item.slug);
  const same = others.filter((i) => i.projectType === item.projectType);
  return [...same, ...others.filter((i) => i.projectType !== item.projectType)].slice(0, count);
}

/** Slugs of every initiative (details pages built ahead of time + sitemap). */
export async function getInitiativeSlugs() {
  return (await getAllInitiatives()).map((i) => i.slug);
}
