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
    defineField({
      name: "email",
      type: "string",
      group: "organisation",
      validation: (r) => r.email(),
      description: "Shown on the Contact page, the Privacy Policy and Terms pages, in the confirmation email visitors receive, and sent to search engines. Leave empty to keep the built-in address. (Messages from the contact form are delivered to the address set on the server, not this one.)",
    }),
    defineField({ name: "phone", type: "string", group: "organisation", description: "With country code, e.g. +91 98765 43210" }),
    defineField({ name: "address", type: "text", rows: 3, group: "organisation" }),
    defineField({ name: "instagram", title: "Instagram link", type: "url", group: "organisation", description: "Full link, e.g. https://www.instagram.com/sparshtrust/. Shown on the Contact page and in the footer. Leave empty to keep the built-in link.", validation: (r) => r.uri({ scheme: ["https", "http"] }) }),
    defineField({ name: "facebook", title: "Facebook link", type: "url", group: "organisation", description: "Full link, e.g. https://www.facebook.com/sparshtrust. Shown on the Contact page and in the footer. Leave empty to keep the built-in link.", validation: (r) => r.uri({ scheme: ["https", "http"] }) }),
    defineField({
      name: "socialLinks",
      title: "Other social profiles",
      type: "array",
      group: "organisation",
      description: "Any other profiles (LinkedIn, YouTube...). Not shown on the site; search engines use them, together with Instagram and Facebook above, to connect the profiles to the website.",
      of: [defineArrayMember({ type: "url", validation: (r) => r.uri({ scheme: ["https", "http"] }) })],
    }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
});
