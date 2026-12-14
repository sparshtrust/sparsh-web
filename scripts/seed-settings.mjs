// Creates the Site Settings document if it does not exist yet (never overwrites what an editor has typed).
import { createClient } from "next-sanity";
const c = createClient({ projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET, apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION, token: process.env.SANITY_WRITE_TOKEN, useCdn: false });
import fs from "fs";
const asset = await c.assets.upload("image", fs.createReadStream("public/og-default.jpg"), { filename: "og-default.jpg" });
await c.createIfNotExists({
  _id: "siteSettings", _type: "siteSettings", siteName: "Sparsh Trust", email: "sparsh.trust@gmail.com",
  defaultSeo: {
    _type: "seo",
    title: "Sparsh Trust - One Act of Kindness Can Create a Lifetime of Impact",
    description: "Sparsh Trust supports initiatives that uplift lives, strengthen communities and create meaningful impact across human and animal welfare.",
    ogImage: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
  },
});
console.log("ok");
