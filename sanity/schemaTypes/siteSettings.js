import { defineArrayMember, defineField, defineType } from "sanity";

// One document for the whole site (Studio > Site Settings). Feeds the default search/share text, the share image used by
// every page that has none of its own, and the organisation details search engines show (structured data).
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "seo", title: "Search & sharing", default: true },
    { name: "organisation", title: "Organisation" },
  ],
  fields: [
    defineField({ name: "siteName", type: "string", initialValue: "Sparsh Trust", group: "seo", description: "Shown as the site name in search results and link previews." }),
    defineField({
      name: "defaultSeo",
      title: "Default search & sharing",
      type: "seo",
      group: "seo",
      description: "Used by any page that has no SEO of its own. The share image is the thumbnail shown when a link is posted on WhatsApp, Facebook, LinkedIn, X and so on.",
    }),
    defineField({ name: "email", type: "string", group: "organisation", validation: (r) => r.email() }),
    defineField({ name: "phone", type: "string", group: "organisation", description: "With country code, e.g. +91 98765 43210" }),
    defineField({ name: "address", type: "text", rows: 3, group: "organisation" }),
    defineField({
      name: "socialLinks",
      title: "Social profiles",
      type: "array",
      group: "organisation",
      description: "Full links to Sparsh's profiles (Instagram, Facebook, LinkedIn, YouTube...). Search engines use these to connect them to the website.",
      of: [defineArrayMember({ type: "url", validation: (r) => r.uri({ scheme: ["https", "http"] }) })],
    }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
});
