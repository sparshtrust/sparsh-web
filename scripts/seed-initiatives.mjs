// Loads the initiatives from the current site (https://sparshtrust.org/our-initiatives/) into Sanity,
// downloading each card photo and uploading it as the card image. Safe to re-run: existing documents are left alone.
//   node --env-file=.env.local scripts/seed-initiatives.mjs              (uses SANITY_WRITE_TOKEN; add --dry-run to preview only)
//   npx sanity exec scripts/seed-initiatives.mjs --with-user-token       (or: your Sanity CLI login, if it is a project member)
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(process.cwd() + "/package.json");
const { SANITY_WRITE_TOKEN: token, NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = "production" } = process.env;
const client = token
  ? (await import("next-sanity")).createClient({ projectId, dataset, token, apiVersion: "2026-01-01", useCdn: false })
  : (await import(pathToFileURL(require.resolve("sanity/cli")))).getCliClient({ apiVersion: "2026-01-01" });

const UPLOADS = "https://sparshtrust.org/wp-content/uploads/";
const H = "human-welfare";
const A = "animal-welfare";
const ON = "ongoing";
const DONE = "completed"; // cards without the "Ongoing" tag on the old site

// In the old site's order. Slugs match the footer's "Explore Initiatives" links.
const INITIATIVES = [
  ["Annapurna", "annapurna", "Gujarat | Maharashtra", H, ON, "2021/09/annapurna-4.jpg"],
  ["Vocational Training", "vocational-training", "Maharashtra", H, ON, "2021/11/vocational-training-1.jpg"],
  ["Night Class", "night-class", "Maharashtra", H, ON, "2021/11/night-school-3.jpg"],
  ["Digitalisation of Zilla Parishad (ZP) Schools", "digitalisation-of-zilla-parishad-zp-schools", "Gujarat | Maharashtra", H, ON, "2021/11/e-learning-digitalization-4.jpg"],
  ["Food Kit Distribution", "food-kit-distribution", "Gujarat", H, ON, "2021/11/food-kit-distribution-8.jpg"],
  ["The Storeroom Project", "the-storeroom-project", "Gujarat | Maharashtra", H, ON, "2021/11/storeroom-project-4-scaled.jpg"], // tagged Human + Animal on the old site
  ["Project Annadata", "project-annadata", "Gujarat", H, ON, "2021/11/annadata-4.jpg"],
  ["Distribution Drives", "distribution-drives", "Gujarat | Maharashtra", H, ON, "2021/11/distribution-drives-2.jpg"],
  ["Infrastructure Development (Human)", "infrastructure-development-human", "Gujarat | Maharashtra", H, ON, "2021/12/00-Cover-human-infra.png"],
  ["Bond Beyond Words", "bond-beyond-words", "Gujarat | Maharashtra", A, ON, "2021/12/animal-infra-development-4.jpg"],
  ["Vrindavan", "vrindavan", "Gujarat", A, ON, "2023/03/IMG-20240205-WA0008.jpg"],
  ["Balashram", "balashram", "Gujarat", H, ON, "2023/02/balashrams-cover.jpg"],
  ["Paw Garage", "paw-garage", "Gujarat", A, ON, "2023/02/paw-garage-cover.jpeg"],
  ["Sankalp Computer Lab", "sankalp-computer-lab", "Gujarat", H, ON, "2024/02/IMG20240207132307-scaled.jpg"],
  ["Lakshya", "lakshya", "Gujarat", H, ON, "2026/04/00-Cover-lakshya.png"],
  ["Onsite Treatment and Emergency Care", "onsite-treatment-and-emergency-care", "Maharashtra", A, DONE, "2021/12/onsite-and-emergency-treatment-5.jpg"],
  ["Medical and Foster Care", "medical-and-foster-care", "Gujarat | Maharashtra", A, DONE, "2021/12/medical-and-foster-care-8.jpg"],
  ["Vanraj Gyan Mandir", "vanraj-gyan-mandir", "Gujarat", H, DONE, "2023/03/Cover.jpeg"],
  ["Sankalp Tailoring Unit & Workshop", "sankalp-tailoring-unit-and-workshop", "Gujarat", H, DONE, "2024/02/IMG-20240205-WA0049.jpg"],
  ["Sakhi", "sakhi", "Gujarat", H, DONE, "2025/07/6-2025-2.png"],
];

const dryRun = process.argv.includes("--dry-run");
let created = 0;
for (const [i, [title, slug, region, projectType, status, file]] of INITIATIVES.entries()) {
  const _id = `initiative-${slug}`;
  if (dryRun) {
    console.log(`${String(i + 1).padStart(2)}. ${title} | ${region} | ${projectType} | ${status}`);
    continue;
  }
  if (await client.getDocument(_id)) {
    console.log("exists, left alone:", title);
    continue;
  }
  const res = await fetch(UPLOADS + file);
  if (!res.ok) throw new Error(`Could not download the photo for ${title}: HTTP ${res.status}`);
  const asset = await client.assets.upload("image", Buffer.from(await res.arrayBuffer()), { filename: file.split("/").pop() });
  await client.createIfNotExists({
    _id,
    _type: "initiative",
    title,
    slug: { _type: "slug", current: slug },
    region,
    projectType,
    status,
    order: (i + 1) * 10,
    image: { _type: "image", alt: title, asset: { _type: "reference", _ref: asset._id } },
  });
  created++;
  console.log("created:", title);
}
console.log(dryRun ? `${INITIATIVES.length} initiatives (dry run, nothing written)` : `Done: ${created} created.`);
