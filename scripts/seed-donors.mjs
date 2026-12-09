// Seeds the "donor" documents in Sanity from lib/content/donors.js's list (stable ids, so re-running updates in place).
import fs from "fs"; import { createClient } from "next-sanity";
const c = createClient({ projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET, apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION, token: process.env.SANITY_WRITE_TOKEN, useCdn: false });
const items = JSON.parse(fs.readFileSync("scripts/_donors.json"));
let i = 0;
for (const d of items) {
  const doc = { _id: `donor-${String(i + 1).padStart(2, "0")}`, _type: "donor", name: d.name || "Sparsh donor partner", order: (i + 1) * 10 };
  if (d.logo) {
    const asset = await c.assets.upload("image", fs.createReadStream("public" + d.logo), { filename: d.logo.split("/").pop() });
    doc.logo = { _type: "image", asset: { _type: "reference", _ref: asset._id } };
  }
  await c.createOrReplace(doc); i++; console.log(doc._id, doc.name);
}
