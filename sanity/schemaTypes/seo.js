import { defineField, defineType } from "sanity";

// Reusable SEO object - attach to any page document as `seo`.
export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", description: "Page title in search results. Recommended: under 60 characters.", validation: (r) => r.max(70).warning("Longer titles get cut off in search results.") }),
    defineField({ name: "description", type: "text", rows: 3, description: "Summary under the title in search results. Recommended: 150-160 characters.", validation: (r) => r.max(200).warning("Longer descriptions get cut off in search results.") }),
    defineField({
      name: "ogImage",
      title: "Share image (thumbnail)",
      type: "image",
      options: { hotspot: true },
      description: "The thumbnail shown when this page's link is shared. 1200x630 (landscape) works best; keep the main subject and any text away from the edges.",
    }),
    defineField({ name: "noIndex", title: "Hide from search engines", type: "boolean", initialValue: false }),
  ],
});
