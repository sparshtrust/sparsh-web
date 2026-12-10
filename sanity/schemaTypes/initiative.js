import { defineField, defineType } from "sanity";

import { FocusPointInput } from "../components/FocusPointInput";
import { PROJECT_STATUSES, PROJECT_TYPES } from "../../lib/initiative-options";

/**
 * One initiative (project). The same document feeds the home page carousel, the /initiatives listing
 * and the initiative's own details page, so it is entered once.
 */
export const initiative = defineType({
  name: "initiative",
  title: "Initiative",
  type: "document",
  groups: [
    { name: "card", title: "Card & filters", default: true },
    { name: "details", title: "Details page" },
    { name: "home", title: "Home page" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "card", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", group: "card", options: { source: "title" }, description: "The page address: /our-initiatives/<slug>", validation: (r) => r.required() }),
    defineField({ name: "cardTitle", title: "Card title (optional)", type: "text", rows: 2, group: "card", description: "Only if the title needs a manual line break on the card." }),
    defineField({
      name: "image",
      title: "Card image",
      type: "image",
      group: "card",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
      validation: (r) => r.required(),
    }),
    defineField({ name: "region", type: "string", group: "card", description: "e.g. Gujarat | Maharashtra", validation: (r) => r.required() }),
    defineField({
      name: "projectType",
      title: "Project type",
      type: "string",
      group: "card",
      options: { list: PROJECT_TYPES, layout: "radio", direction: "horizontal" },
      initialValue: "human-welfare",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "status",
      title: "Project status",
      type: "string",
      group: "card",
      options: { list: PROJECT_STATUSES, layout: "radio", direction: "horizontal" },
      initialValue: "ongoing",
      validation: (r) => r.required(),
    }),
    defineField({ name: "order", type: "number", group: "card", description: "Lower numbers come first, on the listing and on the home page." }),

    // ---- Details page (/our-initiatives/<slug>)
    defineField({
      name: "heroImage",
      title: "Top banner image (optional)",
      type: "image",
      group: "details",
      options: { hotspot: true },
      description: "The photo behind the title, under a green tint. Leave empty to use the card image. The banner is a wide strip, so a tall or square photo gets cropped: set the Banner focus area below to keep the main subject in view.",
    }),
    defineField({
      name: "heroFocus",
      title: "Banner focus area (optional)",
      type: "object",
      group: "details",
      description: "Click or drag on the photo to mark the part that must stay visible. The banner is a wide strip, so the rest of a tall or square photo is cropped away around this point.",
      components: { input: FocusPointInput },
      fields: [
        defineField({ name: "x", type: "number", validation: (r) => r.min(0).max(100) }),
        defineField({ name: "y", type: "number", validation: (r) => r.min(0).max(100) }),
      ],
    }),
    defineField({
      name: "focus",
      title: "Focus tag (optional)",
      type: "string",
      group: "details",
      description: "Shown as a tag next to the project type and status, e.g. Nutrition, Education, Healthcare.",
    }),
    defineField({
      name: "objective",
      type: "text",
      rows: 3,
      group: "details",
      description: "One or two sentences on what this initiative sets out to do. Opens the page as the first row. Also used as the page's search description when SEO is empty.",
    }),
    defineField({
      name: "sections",
      title: "Story sections",
      type: "array",
      group: "details",
      description: "Each section is one row of the page: its label on the left, its content on the right. e.g. Why did we do it? / What did we do? / Outcome",
      of: [
        {
          type: "object",
          name: "section",
          fields: [
            defineField({ name: "heading", title: "Label", type: "string", description: "The small label on the left, e.g. Why did we do it?", validation: (r) => r.required() }),
            defineField({
              name: "content",
              type: "array",
              description: "Build the row from blocks, in the order they should appear. When this is empty, the Text below is shown with two gallery photos.",
              of: [
                {
                  type: "object",
                  name: "storyLead",
                  title: "Headline",
                  fields: [defineField({ name: "text", type: "text", rows: 3, description: "A short statement in large type.", validation: (r) => r.required() })],
                  preview: { select: { title: "text" }, prepare: ({ title }) => ({ title, subtitle: "Headline" }) },
                },
                {
                  type: "object",
                  name: "storyText",
                  title: "Text",
                  fields: [defineField({ name: "body", type: "array", of: [{ type: "block", styles: [{ title: "Normal", value: "normal" }], lists: [{ title: "Bullet", value: "bullet" }] }] })],
                  preview: { select: { body: "body" }, prepare: ({ body }) => ({ title: body?.[0]?.children?.map((c) => c.text).join("") || "Text", subtitle: "Text" }) },
                },
                {
                  type: "object",
                  name: "storyPhotos",
                  title: "Photos",
                  fields: [
                    defineField({
                      name: "images",
                      type: "array",
                      options: { layout: "grid" },
                      description: "Add 1 to 4 photos. 1 = one full-width photo. 2 = side by side. 3 = one full-width on top, two below. 4 = a 2 x 2 grid.",
                      of: [{ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alt text", type: "string" })] }],
                      validation: (r) => r.min(1).max(4),
                    }),
                    defineField({
                      name: "shape",
                      type: "string",
                      options: { list: [{ title: "Wide", value: "wide" }, { title: "Tall", value: "tall" }], layout: "radio", direction: "horizontal" },
                      initialValue: "wide",
                      description: "Frame shape for photos that sit side by side (2, the lower pair of 3, or 4).",
                    }),
                  ],
                  preview: { select: { images: "images" }, prepare: ({ images }) => ({ title: `${images?.length || 0} photo(s)`, subtitle: "Photos", media: images?.[0] }) },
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
                  title: "Impact numbers",
                  fields: [
                    defineField({
                      name: "items",
                      type: "array",
                      description: "Add 3 to 5 numbers. 3 is the design (full size); 4 or 5 sit in one row at a compact size. Need more? Add another Impact numbers block.",
                      validation: (r) => r.min(3).max(5),
                      of: [
                        {
                          type: "object",
                          name: "stat",
                          fields: [
                            defineField({ name: "value", type: "string", description: 'e.g. 120+ or 08+ (counts up from 0)', validation: (r) => r.required() }),
                            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
                            defineField({ name: "text", type: "text", rows: 2 }),
                          ],
                          preview: { select: { title: "value", subtitle: "title" } },
                        },
                      ],
                    }),
                  ],
                  preview: { select: { items: "items" }, prepare: ({ items }) => ({ title: (items || []).map((i) => i.value).join(" · ") || "Impact numbers", subtitle: "Impact numbers" }) },
                },
              ],
            }),
            defineField({
              name: "body",
              title: "Text (simple)",
              type: "array",
              description: "Used only when Content is empty.",
              of: [{ type: "block", styles: [{ title: "Normal", value: "normal" }], lists: [{ title: "Bullet", value: "bullet" }] }],
            }),
          ],
          preview: { select: { title: "heading" } },
        },
      ],
    }),
    defineField({
      name: "gallery",
      type: "array",
      group: "details",
      options: { layout: "grid" },
      description: "Fills the photo slots of sections built from Text (simple). Visitors can click any photo to browse them all.",
      of: [{ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alt text", type: "string" })] }],
    }),
    defineField({
      name: "video",
      title: "Visual story video (optional)",
      type: "file",
      group: "details",
      options: { accept: "video/mp4" },
      description: "Adds a Visual story row with a play button at the end of the story. No video = no Visual story row. MP4 (H.264), 720p, exported for web.",
    }),
    defineField({
      name: "videoPoster",
      title: "Visual story picture (optional)",
      type: "image",
      group: "details",
      options: { hotspot: true },
      description: "The picture under the play button. Leave empty to use a gallery photo.",
    }),

    defineField({ name: "showOnHome", title: "Show on home page", type: "boolean", group: "home", initialValue: false, description: "Adds this initiative to the home page carousel. Only ongoing projects are shown there; completed ones stay on the Initiatives page." }),
    defineField({
      name: "highlight",
      title: "Highlight on home page",
      type: "boolean",
      group: "home",
      initialValue: false,
      description: "Shows the home card in lime instead of white (the project type tag and dove badge are always shown).",
      hidden: ({ document }) => !document?.showOnHome,
    }),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "title", region: "region", status: "status", home: "showOnHome", media: "image" },
    prepare: ({ title, region, status, home, media }) => ({
      title,
      subtitle: [region, status === "completed" ? "Completed" : "Ongoing", home && "On home page"].filter(Boolean).join(" · "),
      media,
    }),
  },
});
