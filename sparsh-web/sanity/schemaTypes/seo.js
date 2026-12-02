import { defineField, defineType } from "sanity";

// Reusable SEO object - attach to any page document as `seo`.
export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", description: "Recommended: under 60 characters" }),
    defineField({ name: "description", type: "text", rows: 3, description: "Recommended: 150-160 characters" }),
    defineField({ name: "ogImage", title: "Social share image", type: "image", description: "1200x630" }),
    defineField({ name: "noIndex", type: "boolean", initialValue: false }),
  ],
});