import { defineField } from "sanity";

/**
 * The building blocks of one section of an initiative's details page. The same set is used by the four fixed sections
 * (Objective, Why did we do it?, What did we do?, Outcome) and by any extra section, in whatever order the editor adds them.
 * Internal names (storyLead, storyText ...) are unchanged so content entered earlier keeps working.
 */
const photo = { type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alt text", type: "string" })] };

export const storyBlocks = [
  {
    type: "object",
    name: "storyLead",
    title: "Title (large heading)",
    fields: [defineField({ name: "text", title: "Title", type: "text", rows: 3, description: "A short statement in large type.", validation: (r) => r.required() })],
    preview: { select: { title: "text" }, prepare: ({ title }) => ({ title, subtitle: "Title" }) },
  },
  {
    type: "object",
    name: "storyText",
    title: "Paragraphs",
    fields: [
      defineField({
        name: "body",
        title: "Text",
        type: "array",
        description: "Press Enter for a new paragraph. Select words to make them bold, italic or a link.",
        of: [
          {
            type: "block",
            styles: [{ title: "Normal", value: "normal" }],
            lists: [
              { title: "Bullet list", value: "bullet" },
              { title: "Numbered list", value: "number" },
            ],
            marks: {
              decorators: [
                { title: "Bold", value: "strong" },
                { title: "Italic", value: "em" },
              ],
              annotations: [
                {
                  name: "link",
                  type: "object",
                  title: "Link",
                  fields: [defineField({ name: "href", title: "URL", type: "url", validation: (r) => r.uri({ scheme: ["http", "https", "mailto", "tel"] }) })],
                },
              ],
            },
          },
        ],
      }),
    ],
    preview: { select: { body: "body" }, prepare: ({ body }) => ({ title: body?.[0]?.children?.map((c) => c.text).join("") || "Paragraphs", subtitle: "Paragraphs" }) },
  },
  {
    type: "object",
    name: "storyPhotos",
    title: "Images",
    fields: [
      defineField({
        name: "images",
        type: "array",
        options: { layout: "grid" },
        description: "Add 1 to 4 images. 1 = one full-width image. 2 = side by side. 3 = one full-width on top, two below. 4 = a 2 x 2 grid. Need more? Add another Images block.",
        of: [photo],
        validation: (r) => r.min(1).max(4),
      }),
      defineField({
        name: "shape",
        type: "string",
        options: { list: [{ title: "Wide", value: "wide" }, { title: "Tall", value: "tall" }], layout: "radio", direction: "horizontal" },
        initialValue: "wide",
        description: "Frame shape for images that sit side by side (2, the lower pair of 3, or 4).",
      }),
    ],
    preview: { select: { images: "images" }, prepare: ({ images }) => ({ title: `${images?.length || 0} image(s)`, subtitle: "Images", media: images?.[0] }) },
  },
  {
    type: "object",
    name: "storyQuote",
    title: "Large text / quote",
    fields: [
      defineField({
        name: "body",
        type: "array",
        description: "Large type. Use bold to highlight words.",
        of: [{ type: "block", styles: [{ title: "Normal", value: "normal" }], lists: [], marks: { decorators: [{ title: "Bold", value: "strong" }], annotations: [] } }],
      }),
    ],
    preview: { select: { body: "body" }, prepare: ({ body }) => ({ title: body?.[0]?.children?.map((c) => c.text).join("") || "Large text", subtitle: "Large text / quote" }) },
  },
  {
    type: "object",
    name: "storyStats",
    title: "Numbers",
    fields: [
      defineField({
        name: "items",
        type: "array",
        description: "Add 1 to 5 numbers. Up to 3 are full size; 4 or 5 sit in one row at a compact size. Need more? Add another Numbers block.",
        validation: (r) => r.min(1).max(5),
        of: [
          {
            type: "object",
            name: "stat",
            fields: [
              defineField({ name: "value", type: "string", description: "e.g. 120+ or 08+ (counts up from 0)", validation: (r) => r.required() }),
              defineField({ name: "title", type: "string", validation: (r) => r.required() }),
              defineField({ name: "text", type: "text", rows: 2 }),
            ],
            preview: { select: { title: "value", subtitle: "title" } },
          },
        ],
      }),
    ],
    preview: { select: { items: "items" }, prepare: ({ items }) => ({ title: (items || []).map((i) => i.value).join(" · ") || "Numbers", subtitle: "Numbers" }) },
  },
];

/** A fixed, always-available section of the details page. Empty = the section is not shown. */
export const mainSection = (name, title, description) =>
  defineField({
    name,
    title,
    type: "array",
    group: "details",
    description: `${description} Optional: if nothing is added, this section does not appear on the page. Add blocks in the order they should show.`,
    of: storyBlocks,
  });
