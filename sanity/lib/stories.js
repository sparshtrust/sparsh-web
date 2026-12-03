import { stories as builtIn } from "@/lib/content/stories";
import { client } from "./client";
import { urlFor } from "./image";

const QUERY = `*[_type == "story" && defined(video.asset)] | order(_createdAt asc) {
  _id, title, poster, "video": video.asset->url
}`;

// Matches a Studio title to a built-in slide, ignoring case, spacing and doubled "a" (Pathshala / Pathshaala).
const key = (title = "") => title.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/a{2,}/g, "a");

const posterOf = (image) => ({ image: urlFor(image).width(1600).height(900).fit("crop").url(), size: [16, 9], crop: [0, 0, 16, 9] });

/** Slides for "Sparsh Stories": the designed five, each with its Studio video once uploaded,
 *  followed by any new Studio stories that have a cover image. Refreshed at most once a minute. */
export async function getStories() {
  const docs = await client.withConfig({ useCdn: false }).fetch(QUERY, {}, { next: { revalidate: 60 } });
  const byKey = new Map(docs.map((d) => [key(d.title), d]));

  const designed = builtIn.map((slide) => {
    const doc = byKey.get(key(slide.title));
    if (!doc) return slide;
    byKey.delete(key(slide.title));
    return { ...slide, video: doc.video, ...(doc.poster?.asset && posterOf(doc.poster)) };
  });

  const added = [...byKey.values()]
    .filter((d) => d.poster?.asset)
    .map((d) => ({ slug: d._id, title: d.title, video: d.video, ...posterOf(d.poster) }));

  return [...designed, ...added];
}
