import { defineField, defineType } from "sanity";

// Created by the website's contact form (/api/contact). Read-only in Studio.
export const contactMessage = defineType({
  name: "contactMessage",
  title: "Contact message",
  type: "document",
  readOnly: true,
  fields: [
    defineField({ name: "name", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "purpose", type: "string" }),
    defineField({ name: "message", type: "text", rows: 5 }),
    defineField({ name: "submittedAt", type: "datetime" }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "submittedAt", direction: "desc" }] }],
  preview: { select: { title: "name", subtitle: "purpose" } },
});
