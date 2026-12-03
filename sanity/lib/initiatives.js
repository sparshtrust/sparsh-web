import { initiatives as builtIn } from "@/lib/content/initiatives";
import { client } from "./client";
import { urlFor } from "./image";

const QUERY = `*[_type == "initiative" && defined(slug.current) && defined(image.asset)]
  | order(coalesce(order, 9999) asc, _createdAt asc) {
    "id": _id, "slug": slug.current, title, cardTitle, region, tag, ongoing, dove, image
  }`;

// The built-in cards (Figma placeholders), shown only while Sanity has no initiatives yet.
const fallback = () =>
  builtIn.map(({ image, lines, ...item }, i) => ({
    ...item,
    id: `${item.slug}-${i}`,
    cardTitle: lines?.join("\n"),
    imageUrl: image,
    imageAlt: "",
  }));

/** Initiative cards for the carousel. Refreshed at most once a minute, so Studio edits appear without a redeploy. */
export async function getInitiatives() {
  const docs = await client.withConfig({ useCdn: false }).fetch(QUERY, {}, { next: { revalidate: 60 } });
  if (!docs.length) return fallback();
  return docs.map(({ image, ...doc }) => ({
    ...doc,
    imageUrl: urlFor(image).width(1088).height(1120).fit("crop").url(),
    imageAlt: image.alt || "",
  }));
}
