import { mediaItems as builtIn } from "@/lib/content/media-coverage";
import { client } from "./client";
import { urlFor } from "./image";

const QUERY = `*[_type == "mediaCoverage" && defined(date) && defined(image.asset)]
  | order(date desc, _createdAt desc) {
    "id": _id, title, date, text, image, "w": image.asset->metadata.dimensions.width, "h": image.asset->metadata.dimensions.height
  }`;

// "2026-03-06" -> "Mar 06, 2026" (UTC, so the day never shifts with the server's time zone)
const label = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });
};

const byNewest = (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);

/** Press items for the Media Coverage page, newest first. Refreshed at most once a minute, so Studio edits appear without a redeploy.
 *  The built-in items (lib/content/media-coverage.js) show only while Sanity has none yet. */
export async function getMediaItems() {
  const docs = await client.withConfig({ useCdn: false }).fetch(QUERY, {}, { next: { revalidate: 60 } });
  if (!docs.length) return [...builtIn].sort(byNewest).map((m) => ({ ...m, id: m.date + m.title, dateLabel: label(m.date) }));
  return docs.map((d) => ({
    id: d.id,
    date: d.date,
    dateLabel: label(d.date),
    title: d.title,
    text: d.text,
    // One 1600px-wide file serves both the list and the preview (the browser caches it once)
    image: { src: urlFor(d.image).width(1600).auto("format").url(), w: d.w || 1600, h: d.h || 1000, alt: d.image.alt || `${d.title} clipping, ${label(d.date)}` },
  }));
}
