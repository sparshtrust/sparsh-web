import { defineField, defineType } from "sanity";

export const donor = defineType({
  name: "donor",
  title: "Donor",
  type: "document",
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  fields: [
    defineField({
      name: "name",
      type: "string",
      description: "Shown under the logo for screen readers, and as the card text when there is no logo.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "logo",
      type: "image",
      description: "Optional. Square or wide logo on a transparent or white background (PNG/JPG/WebP). Without one, the donor appears as a name card on the Our Donors page.",
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers come first. Leave empty to place a new donor at the end.",
    }),
  ],
  preview: { select: { title: "name", media: "logo", order: "order" }, prepare: ({ title, media, order }) => ({ title, media, subtitle: order != null ? `#${order}` : "" }) },
});
