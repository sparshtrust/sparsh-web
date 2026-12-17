import { faqs as builtIn } from "@/lib/content/faq";
import { client } from "./client";

const QUERY = `*[_type == "faq" && defined(question) && defined(answer) && $page in pages] | order(coalesce(order, 9999) asc, _createdAt asc) { _id, question, answer }`;

/** FAQs for one page ("home" | "donors"): [{ question, answer, withContactLink? }]. Sanity first; the built-in list
 *  while that page has none there. Refreshed at most once a minute. */
export async function getFaqs(page) {
  const docs = await client.withConfig({ useCdn: false }).fetch(QUERY, { page }, { next: { revalidate: 60, tags: ["faq"] } });
  return docs.length ? docs.map((d) => ({ question: d.question, answer: d.answer })) : builtIn;
}
