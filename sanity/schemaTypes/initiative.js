import { defineField, defineType } from "sanity";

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
      name: "objective",
      type: "text",
      rows: 3,
      group: "details",
      description: "One or two sentences on what this initiative sets out to do. Also used as the page's search description when SEO is empty.",
    }),
    defineField({
      name: "sections",
      title: "Story sections",
      type: "array",
      group: "details",
      description: "e.g. Why did we do it? / What did we do? / Outcome",
      of: [
        {
          type: "object",
          name: "section",
          fields: [
            defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
            defineField({ name: "body", type: "array", of: [{ type: "block", styles: [{ title: "Normal", value: "normal" }], lists: [{ title: "Bullet", value: "bullet" }] }] }),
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
      of: [{ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alt text", type: "string" })] }],
    }),

    defineField({ name: "showOnHome", title: "Show on home page", type: "boolean", group: "home", initialValue: false, description: "Adds this initiative to the home page carousel." }),
    defineField({
      name: "highlight",
      title: "Highlight on home page",
      type: "boolean",
      group: "home",
      initialValue: false,
      description: "The home card always shows its project type and dove badge (otherwise they appear on hover).",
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
