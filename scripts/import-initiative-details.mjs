// Copies each initiative's details page content from the current site (sparshtrust.org) into Sanity:
// objective, story sections (Why did we do it? / What did we do? / Outcome ...) and the photo gallery.
// Only fills fields that are still empty, so edits made in Studio are never overwritten. Safe to re-run.
//   node --env-file=.env.local scripts/import-initiative-details.mjs            (add --dry-run to preview only)
import { createClient } from "next-sanity";

const { SANITY_WRITE_TOKEN: token, NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = "production" } = process.env;
if (!token || !projectId) throw new Error("Needs SANITY_WRITE_TOKEN and NEXT_PUBLIC_SANITY_PROJECT_ID (run with --env-file=.env.local).");
const client = createClient({ projectId, dataset, token, apiVersion: "2026-01-01", useCdn: false });
const dryRun = process.argv.includes("--dry-run");

const OLD = "https://sparshtrust.org/our-initiatives/";
// New slug -> old site slug, where they differ
const OLD_SLUG = {
  "night-class": "night-school",
  "digitalisation-of-zilla-parishad-zp-schools": "digitalisation-of-zilla-parishad-schools",
  balashram: "balashrams",
  "vanraj-gyan-mandir": "school-adoption-vanraj-gyan-mandir",
  "sankalp-tailoring-unit-and-workshop": "sankalp-tailoring-unit-workshop",
};

const ENTITIES = { nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", ndash: "–", mdash: "—", hellip: "…", rsquor: "’" };
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
const clean = (html) => decode(html.replace(/<[^>]+>/g, "")).replace(/[ \t ]+/g, " ").trim();

let keySeq = 0;
const key = () => `k${(keySeq++).toString(36)}${Math.random().toString(36).slice(2, 7)}`;
const block = (text, listItem) => ({
  _type: "block",
  _key: key(),
  style: "normal",
  markDefs: [],
  children: [{ _type: "span", _key: key(), text, marks: [] }],
  ...(listItem ? { listItem: "bullet", level: 1 } : {}),
});

/** HTML of one section -> Portable Text paragraphs (blank lines / <br><br> / </p> split paragraphs; <li> become bullets). */
function toBlocks(html) {
  const out = [];
  const marked = html
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n\n•LI${t}\n\n`)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|ul|ol)>/gi, "\n\n");
  for (const para of clean(marked).split(/\n\s*\n/)) {
    const text = para.replace(/\s*\n\s*/g, " ").trim();
    if (!text) continue;
    if (text.startsWith("•LI")) out.push(block(text.slice(3).trim(), true));
    else out.push(block(text));
  }
  return out;
}

function parse(html) {
  const start = html.indexOf('<div class="singlepost">');
  const body = start < 0 ? "" : html.slice(start + 24, html.indexOf("</div>", start));
  // Split on headings (h2-h5); the text before the first heading is ignored
  const parts = body.split(/<h[2-5][^>]*>([\s\S]*?)<\/h[2-5]>/i);
  const sections = [];
  for (let i = 1; i < parts.length; i += 2) {
    const heading = clean(parts[i]).replace(/\s+([?:!.,])/g, "$1");
    const blocks = toBlocks(parts[i + 1] || "");
    if (heading && blocks.length) sections.push({ heading, blocks });
  }
  const g = html.indexOf("gallary-items");
  const galleryHtml = g < 0 ? "" : html.slice(g, html.indexOf("load-more", g) > 0 ? html.indexOf("load-more", g) : g + 20000);
  const gallery = [...new Set([...galleryHtml.matchAll(/<img[^>]+src="(https:\/\/sparshtrust\.org\/wp-content\/uploads\/[^"]+)"/g)].map((m) => m[1]))];
  return { sections, gallery };
}

async function upload(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return client.assets.upload("image", Buffer.from(await res.arrayBuffer()), { filename: url.split("/").pop() });
}

const docs = await client.fetch(`*[_type == "initiative" && defined(slug.current)] | order(order asc) { _id, title, "slug": slug.current, objective, "hasSections": count(sections) > 0, "hasGallery": count(gallery) > 0 }`);
for (const doc of docs) {
  const url = OLD + (OLD_SLUG[doc.slug] || doc.slug) + "/";
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) {
    console.log(`skipped ${doc.title}: ${url} answered ${res.status}`);
    continue;
  }
  const { sections, gallery } = parse(await res.text());
  const objectiveIdx = sections.findIndex((s) => /^objective/i.test(s.heading));
  const objective = objectiveIdx >= 0 ? sections[objectiveIdx].blocks.map((b) => b.children[0].text).join("\n\n") : undefined;
  const story = sections.filter((_, i) => i !== objectiveIdx);

  console.log(`${doc.title}: objective ${objective ? "yes" : "no"}, sections [${story.map((s) => `${s.heading} (${s.blocks.length})`).join(", ")}], ${gallery.length} photos`);
  if (dryRun) continue;

  const set = {};
  if (!doc.objective && objective) set.objective = objective;
  if (!doc.hasSections && story.length) set.sections = story.map((s) => ({ _type: "section", _key: key(), heading: s.heading, body: s.blocks }));
  if (!doc.hasGallery && gallery.length) {
    const images = [];
    for (const src of gallery) {
      try {
        const asset = await upload(src);
        images.push({ _type: "image", _key: key(), alt: `${doc.title}`, asset: { _type: "reference", _ref: asset._id } });
      } catch (err) {
        console.log(`  photo skipped (${err.message})`);
      }
    }
    if (images.length) set.gallery = images;
  }
  if (Object.keys(set).length) {
    await client.patch(doc._id).set(set).commit();
    console.log(`  saved: ${Object.keys(set).join(", ")}`);
  } else console.log("  nothing to fill");
}
console.log(dryRun ? "Dry run: nothing written." : "Done.");
