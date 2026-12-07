import { defineField, defineType } from "sanity";

export const mediaCoverage = defineType({
  name: "mediaCoverage",
  title: "Media Coverage",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Publication", type: "string", description: "e.g. Divya Bhaskar", validation: (r) => r.required() }),
    defineField({ name: "date", title: "Date", type: "date", description: "Newest dates are shown first on the page.", validation: (r) => r.required() }),
    defineField({ name: "text", title: "Description", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({
      name: "image",
      title: "Clipping",
      type: "image",
      description: "Used in the list and in the enlarged preview. Landscape works best (about 545 x 350); taller clippings are cropped from the top in the list and shown in full in the preview.",
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
      validation: (r) => r.required(),
    }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});
