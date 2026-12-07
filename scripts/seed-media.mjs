// Copies the built-in media coverage items into Sanity. Safe to re-run: existing documents are left alone.
//   npx sanity exec scripts/seed-media.mjs --with-user-token     (add "-- --dry-run" to preview only)
import { createReadStream } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(process.cwd() + "/package.json");
const { getCliClient } = await import(pathToFileURL(require.resolve("sanity/cli")));
const client = getCliClient({ apiVersion: "2026-01-01" });
const { mediaItems } = await import(pathToFileURL(process.cwd() + "/lib/content/media-coverage.js"));

const dryRun = process.argv.includes("--dry-run");
for (const item of mediaItems) {
  const _id = `media-${item.date}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  if (dryRun) {
    console.log(_id, item.image.src);
    continue;
  }
  if (await client.getDocument(_id)) {
    console.log("exists, left alone:", _id);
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
