// Copies the built-in media coverage items (lib/content/media-coverage.js) into Sanity, clippings included.
// Safe to re-run: existing documents are left alone, so edits made in Studio are never overwritten.
//   node --env-file=.env.local scripts/seed-media.mjs            (add --dry-run to preview only)
import { createReadStream } from "node:fs";
import { pathToFileURL } from "node:url";
import { createClient } from "next-sanity";

const { SANITY_WRITE_TOKEN: token, NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = "production" } = process.env;
if (!token || !projectId) throw new Error("Needs SANITY_WRITE_TOKEN and NEXT_PUBLIC_SANITY_PROJECT_ID (run with --env-file=.env.local).");
const client = createClient({ projectId, dataset, token, apiVersion: "2026-01-01", useCdn: false });
const { mediaItems } = await import(pathToFileURL(process.cwd() + "/lib/content/media-coverage.js"));

const dryRun = process.argv.includes("--dry-run");
for (const item of mediaItems) {
  const _id = `media-${item.date}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  if (await client.getDocument(_id)) {
    console.log("exists, left alone:", _id);
    continue;
  }
  if (dryRun) {
    console.log("would create:", _id, item.image.src);
    continue;
  }
  const file = `public${item.image.src}`;
  const asset = await client.assets.upload("image", createReadStream(file), { filename: item.image.src.split("/").pop() });
  await client.createIfNotExists({
    _id,
    _type: "mediaCoverage",
    title: item.title,
    date: item.date,
    text: item.text,
    image: { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: item.image.alt },
  });
  console.log("created:", _id);
}
console.log(dryRun ? "Dry run: nothing written." : "Done.");
