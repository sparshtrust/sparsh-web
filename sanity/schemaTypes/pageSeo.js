import { defineField, defineType } from "sanity";

export const PAGES = [
  { title: "Home", value: "/" },
  { title: "Our Initiatives (listing)", value: "/our-initiatives" },
  { title: "Our Story", value: "/our-story" },
  { title: "Our Team", value: "/our-team" },
  { title: "Our Donors", value: "/our-donors" },
  { title: "Media Coverage", value: "/media-coverage" },
  { title: "Contact", value: "/contact" },
  { title: "Privacy Policy", value: "/privacy-policy" },
  { title: "Terms & Conditions", value: "/terms-and-conditions" },
];

// Search & sharing text for the fixed pages. Initiative pages have their own SEO tab inside each initiative.
export const pageSeo = defineType({
  name: "pageSeo",
  title: "Page SEO",
  type: "document",
  fields: [
    defineField({
      name: "path",
      title: "Page",
      type: "string",
      options: { list: PAGES, layout: "dropdown" },
      description: "Which page this applies to. Use one entry per page.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "seo", title: "SEO", type: "seo", description: "Anything left empty keeps the page's built-in text or the Site Settings default." }),
  ],
  preview: { select: { path: "path", media: "seo.ogImage" }, prepare: ({ path, media }) => ({ title: PAGES.find((p) => p.value === path)?.title || path || "Page SEO", subtitle: path, media }) },
});
