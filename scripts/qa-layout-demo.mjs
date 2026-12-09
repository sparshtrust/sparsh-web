// QA demo: gives every initiative's details page examples of each dynamic layout, using its existing text and gallery photos.
//   node --env-file=.env.local scripts/qa-layout-demo.mjs            (backs up the originals to scripts/qa-backup.json first)
//   node --env-file=.env.local scripts/qa-layout-demo.mjs --restore  (puts the backed-up sections back)
// Photo blocks: 1 = full width, 2 = side by side, 3 = one full + two, 4 = 2 x 2. Impact numbers: 1-4 columns (slider on phones).
import fs from "node:fs";
import { createClient } from "next-sanity";

const { SANITY_WRITE_TOKEN: token, NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = "production" } = process.env;
const client = createClient({ projectId, dataset, token, apiVersion: "2026-01-01", useCdn: false });
const BACKUP = "scripts/qa-backup.json";

if (process.argv.includes("--restore")) {
  for (const d of JSON.parse(fs.readFileSync(BACKUP, "utf8"))) await client.patch(d._id).set({ sections: d.sections }).commit();
  console.log("Restored.");
  process.exit(0);
}

const docs = await client.fetch(`*[_type == "initiative" && defined(slug.current)] | order(order asc) { _id, title, "slug": slug.current, sections, gallery }`);
if (!fs.existsSync(BACKUP)) fs.writeFileSync(BACKUP, JSON.stringify(docs.map(({ _id, sections }) => ({ _id, sections })), null, 1));

let k = 0;
const key = () => `qa${(k++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const PHOTO_PLANS = [[1, 2, 3], [2, 3, 1], [3, 1, 2], [4, 2, 1], [4, 1, 2], [1, 4, 2], [2, 1, 4]];
const STAT_SAMPLES = [
  { value: "120+", title: "Initiatives Supported", text: "Sample number for QA." },
  { value: "08+", title: "Years Of Service", text: "Sample number for QA." },
  { value: "75+", title: "NGO & Community Partners", text: "Sample number for QA." },
  { value: "5,000+", title: "Lives Touched", text: "Sample number for QA." },
  { value: "40+", title: "Villages Reached", text: "Sample number for QA." },
];

for (const [i, d] of docs.entries()) {
  const orig = (d.sections || []).filter((s) => s.body?.length || s.content?.length);
  const pool = [...(d.gallery || [])];
  const plan = PHOTO_PLANS[i % PHOTO_PLANS.length];
  const nStats = (i % 3) + 3; // 3 to 5
  const photos = (n) => ({
    _type: "storyPhotos",
    _key: key(),
    shape: "wide",
    images: pool.splice(0, n).map((g) => ({ ...g, _key: key() })),
  });

  const sections = orig.map((s, si) => {
    const blocks = { lead: null, text: { _type: "storyText", _key: key(), body: s.body }, photos: null, stats: null };
    if (si === 1) blocks.lead = { _type: "storyLead", _key: key(), text: `${d.title}: what we set out to do on the ground.` };
    const n = plan[si];
    if (n && pool.length >= n) blocks.photos = photos(n);
    if (si === orig.length - 1) blocks.stats = { _type: "storyStats", _key: key(), items: STAT_SAMPLES.slice(0, nStats).map((x) => ({ _type: "stat", _key: key(), ...x })) };
    // Different order on different pages: nothing is fixed (photos / table can come before or after the text)
    const ORDERS = [["lead", "text", "photos", "stats"], ["photos", "text", "stats"], ["stats", "text", "photos"], ["text", "stats", "photos"], ["photos", "stats", "text"]];
    const content = ORDERS[(i + si) % ORDERS.length].map((t) => blocks[t]).filter(Boolean);
    if (blocks.lead && !content.includes(blocks.lead)) content.unshift(blocks.lead);
    return { _type: "section", _key: s._key, heading: s.heading, content };
  });

  await client.patch(d._id).set({ sections }).commit();
  console.log(`${d.slug}: photos ${plan.join("/")}, ${nStats} number(s)`);
}
