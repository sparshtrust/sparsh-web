import { defineField, defineType } from "sanity";

// Where a FAQ can appear. To show FAQs on another page later: add it here, then pass `page="<value>"` to <Faq /> on that page.
export const FAQ_PAGES = [
  { title: "Home page", value: "home" },
  { title: "Our Donors page", value: "donors" },
];

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "answer",
      type: "text",
      rows: 4,
      description: "Plain text. Also sent to search engines as the answer to this question (FAQ rich results).",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "pages",
      title: "Show on",
      type: "array",
      of: [{ type: "string" }],
      options: { list: FAQ_PAGES, layout: "grid" },
      initialValue: ["home", "donors"],
      description: "Tick every page this question should appear on: Home, Our Donors, or both. Each page shows only its own questions.",
      validation: (r) => r.required().min(1).unique(),
    }),
    defineField({ name: "order", type: "number", description: "Lower numbers come first. Leave empty to place a new question at the end." }),
  ],
  preview: {
    select: { title: "question", pages: "pages", order: "order" },
    prepare: ({ title, pages, order }) => ({
      title,
      subtitle: [order != null && `#${order}`, (pages || []).map((p) => FAQ_PAGES.find((x) => x.value === p)?.title || p).join(" + ")].filter(Boolean).join(" · "),
    }),
  },
});
