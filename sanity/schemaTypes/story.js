import { defineField, defineType } from "sanity";

export const story = defineType({
  name: "story",
  title: "Sparsh Story",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "To add a video to an existing slide, use its name: Paw Garage, Masti Ki Pathshala, Pankh, Gurukul or Aashray.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "video",
      type: "file",
      options: { accept: "video/mp4" },
      description: "MP4 (H.264). Smaller files start faster: 720p, exported for web / fast start, is ideal.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "poster",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      description: "Optional for the five existing slides (they already have one). Required for a new story to appear.",
    }),
  ],
  preview: { select: { title: "title", media: "poster" } },
});
