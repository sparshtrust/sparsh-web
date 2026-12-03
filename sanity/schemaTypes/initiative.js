import { defineField, defineType } from "sanity";

export const initiative = defineType({
  name: "initiative",
  title: "Initiative",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "cardTitle", title: "Card title (optional)", type: "text", rows: 2, description: "Only if the title needs a manual line break on the card." }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
      validation: (r) => r.required(),
    }),
    defineField({ name: "region", type: "string", description: "e.g. Gujarat | Maharashtra", validation: (r) => r.required() }),
    defineField({ name: "tag", type: "string", description: "Always-visible tag, e.g. Human Welfare. Without one, it only shows on hover." }),
    defineField({ name: "ongoing", type: "boolean", initialValue: false }),
    defineField({ name: "dove", title: "Always show dove badge", type: "boolean", initialValue: false }),
    defineField({ name: "order", type: "number", description: "Lower numbers come first." }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "region", media: "image" } },
});
