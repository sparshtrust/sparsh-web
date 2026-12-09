// Seeds the "testimonial" documents from the built-in list (stable ids; re-running updates in place).
import fs from "fs"; import { createClient } from "next-sanity";
import { testimonials } from "../lib/content/home.js";
const c = createClient({ projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET, apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION, token: process.env.SANITY_WRITE_TOKEN, useCdn: false });
let i = 0;
for (const t of testimonials.items) {
  const asset = await c.assets.upload("image", fs.createReadStream("public" + t.src), { filename: t.src.split("/").pop() });
  await c.createOrReplace({ _id: `testimonial-${i + 1}`, _type: "testimonial", quote: t.quote, author: t.author, order: (i + 1) * 10,
    photo: { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: t.alt } });
  i++; console.log(t.author);
}
