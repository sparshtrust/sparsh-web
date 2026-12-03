import { client } from "./client";
import { urlFor } from "./image";

// If several exist, the most recently published one is used.
const QUERY = `*[_type == "homeVideo" && defined(video.asset)] | order(_updatedAt desc)[0] {
  poster, "video": video.asset->url
}`;

/** The About section's video and optional cover image ({} until one is published). Refreshed at most once a minute. */
export async function getHomeVideo() {
  const doc = await client.withConfig({ useCdn: false }).fetch(QUERY, {}, { next: { revalidate: 60 } });
  if (!doc) return {};
  return { video: doc.video, poster: doc.poster?.asset ? urlFor(doc.poster).width(1600).height(1000).fit("crop").url() : undefined };
}
