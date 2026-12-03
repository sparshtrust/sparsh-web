// Copies the built-in initiative cards into Sanity. Safe to re-run: existing documents are left alone.
//   npx sanity exec scripts/seed-initiatives.mjs --with-user-token     (add "-- --dry-run" to preview only)
import { createReadStream } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(process.cwd() + "/package.json");
const { getCliClient } = await import(pathToFileURL(require.resolve("sanity/cli")));
const sharp = require("sharp");
const client = getCliClient({ apiVersion: "2026-01-01" });
const { initiatives } = await import(pathToFileURL(process.cwd() + "/lib/content/initiatives.js"));

// Turn the Figma placement (image box inside a 542x558 card) into a Sanity crop, so cards look the same.
async function figmaCrop(file, [x, y, w, h]) {
  const { width: nw, height: nh } = await sharp(file).metadata();
  const s = Math.max(w / nw, h / nh); // object-cover scale inside the box
  const ox = x + (w - nw * s) / 2;
  const oy = y + (h - nh * s) / 2;
  const c = (v) => Math.min(1, Math.max(0, Number(v.toFixed(4))));
  const left = c(-ox / s / nw), right = c(1 - (542 - ox) / s / nw);
  const top = c(-oy / s / nh), bottom = c(1 - (558 - oy) / s / nh);
  return {
    crop: { _type: "sanity.imageCrop", top, bottom, left, right },
    hotspot: { _type: "sanity.imageHotspot", x: (left + 1 - right) / 2, y: (top + 1 - bottom) / 2, width: 1 - left - right, height: 1 - top - bottom },
  };
}

const unique = initiatives.filter((item, i) => initiatives.findIndex((o) => o.slug === item.slug) === i);
const dryRun = process.argv.includes("--dry-run");
for (const [i, item] of unique.entries()) {
  const _id = `initiative-${item.slug}`;
  if (dryRun) {
    console.log(_id, (await figmaCrop(`public${item.image}`, item.crop)).crop);
    continue;
  }
  if (await client.getDocument(_id)) {
    console.log("exists, left alone:", _id);
    continue;
  }
  const file = `public${item.image}`;
  const asset = await client.assets.upload("image", createReadStream(file), { filename: item.image.split("/").pop() });
  await client.createIfNotExists({
    _id,
    _type: "initiative",
    title: item.title,
    slug: { _type: "slug", current: item.slug },
    ...(item.lines && { cardTitle: item.lines.join("\n") }),
    image: { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: item.title, ...(await figmaCrop(file, item.crop)) },
    region: item.region,
    ...(item.tag && { tag: item.tag }),
    ongoing: Boolean(item.ongoing),
    dove: false,
    order: (i + 1) * 10,
  });
  console.log("created:", _id);
}
