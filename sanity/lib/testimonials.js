import { testimonials as builtIn } from "@/lib/content/home";
import { client } from "./client";
import { urlFor } from "./image";

const QUERY = `*[_type == "testimonial" && defined(quote) && defined(author)] | order(coalesce(order, 9999) asc, _createdAt asc) { _id, quote, author, photo }`;

/** Testimonials for the home slider: [{ quote, author, src, label, alt, crop? }]. Sanity first; the built-in set until any
 *  exist there. A testimonial without a photo borrows one of the built-in photos. Refreshed at most once a minute. */
export async function getTestimonials() {
  const docs = await client.withConfig({ useCdn: false }).fetch(QUERY, {}, { next: { revalidate: 60, tags: ["testimonial"] } });
  if (!docs.length) return builtIn.items;
  return docs.map((d, i) => {
    const spare = builtIn.items[i % builtIn.items.length];
    if (!d.photo?.asset) return { ...spare, quote: d.quote, author: d.author };
    return {
      quote: d.quote,
      author: d.author,
      src: urlFor(d.photo).width(1656).height(1240).fit("crop").auto("format").url(),
      label: d.author,
      alt: d.photo.alt || `Photo shared with ${d.author}'s testimonial`,
    };
  });
}
