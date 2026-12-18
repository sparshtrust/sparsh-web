import { defineField, defineType } from "sanity";

import { FocusPointInput } from "../components/FocusPointInput";
import { mainSection, storyBlocks } from "./storyBlocks";
import { PROJECT_STATUSES, PROJECT_TYPES } from "../../lib/initiative-options";

/** Longest focus tag allowed: longer labels would wrap inside the round banner pill. */
const FOCUS_TAG_MAX = 30;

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
      name: "focusTags",
      title: "Focus tags (optional)",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "details",
      description: "Shown on the details page banner between the project type and the status, e.g. Nutrition, Green Initiatives, Healthcare. Type a tag and press Enter to add it. Keep each one short (a word or two); up to 6 fit neatly.",
      validation: (r) =>
        r.custom((tags) => {
          const list = (tags || []).map((t) => (t || "").trim()).filter(Boolean);
          const long = list.find((t) => t.length > FOCUS_TAG_MAX);
          if (long) return `"${long}" is too long for a banner tag: keep each tag to ${FOCUS_TAG_MAX} characters or fewer.`;
          const lower = list.map((t) => t.toLowerCase());
          const dup = list.find((t, i) => lower.indexOf(t.toLowerCase()) !== i);
          if (dup) return `"${dup}" is added more than once.`;
          return true;
        }).custom((tags) => ((tags || []).filter((t) => t?.trim()).length > 6 ? { message: "More than 6 tags makes the banner busy. They will all show, wrapped onto more lines.", level: "warning" } : true)),
    }),
    defineField({
      name: "focus",
      title: "Focus tag (old single tag)",
      type: "string",
      group: "details",
      hidden: ({ document }) => !document?.focus,
      description: "Entered before multiple Focus tags were possible. It still shows on the banner. You can add it to Focus tags above and clear this.",
    }),
    // The four main sections: always available, all optional (an empty one is not shown). Each is built from free-order blocks.
    mainSection("objectiveBlocks", "Objective", "What this initiative sets out to do. Opens the page. The first paragraph is also used as the search description when SEO is empty."),
    mainSection("whyBlocks", "Why did we do it?", "The need or problem behind the initiative."),
    mainSection("whatBlocks", "What did we do?", "The work that was carried out."),
    mainSection("outcomeBlocks", "Outcome", "The results and impact."),
    defineField({
      name: "objective",
      title: "Objective (old plain text)",
      type: "text",
      rows: 3,
      group: "details",
      hidden: ({ document }) => !document?.objective,
      description: "Entered before the Objective section above existed. It still shows until the Objective section above has content. You can copy it there and clear this.",
    }),
    defineField({
      name: "sections",
      title: "More sections (optional)",
      type: "array",
      group: "details",
      description: "Add as many extra sections as you like, each with its own label on the left and any blocks on the right. They appear after the four main sections above. (Older Why / What / Outcome entries still show in their place until the main section above has content.)",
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
              of: storyBlocks,
            }),
            defineField({
              name: "body",
              title: "Text (simple)",
              type: "array",
              hidden: ({ parent }) => !parent?.body?.length,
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
