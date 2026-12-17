import { defineField, defineType } from "sanity";

export const homeVideo = defineType({
  name: "homeVideo",
  title: "Home Page - About Us Section",
  type: "document",
  fields: [
    defineField({
      name: "video",
      type: "file",
      options: { accept: "video/mp4" },
      description: "Plays from the picture in the home page About section. MP4 (H.264), ideally 720p and exported for web / fast start.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "poster",
      title: "Cover image (optional)",
      type: "image",
      options: { hotspot: true },
      description: "Replaces the current picture. Leave empty to keep it.",
    }),
  ],
  preview: { prepare: () => ({ title: "About video and cover image" }) },
});
