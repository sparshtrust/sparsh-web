import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", rows: 6, description: "The words only. Quotation marks are added automatically.", validation: (r) => r.required() }),
    defineField({ name: "author", title: "Name", type: "string", description: "Name only (no title or company).", validation: (r) => r.required() }),
    defineField({
      name: "photo",
      type: "image",
      options: { hotspot: true },
      description: "Shown beside the words on the home page. Landscape (about 4:3) works best. If left empty, one of the standard photos is used.",
      fields: [defineField({ name: "alt", type: "string", description: "Describe the photo for screen readers." })],
    }),
    defineField({ name: "order", type: "number", description: "Lower numbers come first. Leave empty to add at the end." }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "author", subtitle: "quote", media: "photo" } },
});
