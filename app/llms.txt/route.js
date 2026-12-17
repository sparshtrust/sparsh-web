import { about, hero } from "@/lib/content/home";
import { PROJECT_TYPES } from "@/lib/initiative-options";
import { siteConfig } from "@/lib/site";
import { getAllInitiatives } from "@/sanity/lib/initiatives";
import { getSiteContact } from "@/sanity/lib/siteContact";

// /llms.txt (https://llmstxt.org): a plain-text guide to the site for AI assistants, built from the site content
// and the current initiatives in Sanity. Links always use the live address. Regenerated at most once an hour.
export const revalidate = 3600;

const PAGES = [
  ["Home", "", "Who Sparsh Trust is, featured initiatives, impact in numbers, stories, team, donors and FAQs."],
  ["Our Initiatives", "/our-initiatives", "Every project, filterable by type (human / animal welfare) and status (ongoing / completed)."],
  ["Our Story", "/our-story", "How Sparsh began in 2009 on the principle of Jivdaya, its journey and focus areas."],
  ["Our Team", "/our-team", "Founders, trustees and the team behind Sparsh Trust."],
  ["Our Donors", "/our-donors", "Individuals and organisations who support Sparsh Trust."],
  ["Media Coverage", "/media-coverage", "Press coverage of Sparsh Trust's work."],
  ["Contact", "/contact", "Get in touch to donate, volunteer or partner."],
  ["Privacy Policy", "/privacy-policy", "What personal information the website collects and how it is used."],
  ["Terms & Conditions", "/terms-and-conditions", "Terms of use of the website, including how donations work."],
];

const clean = (s) => s.replace(/\s+/g, " ").trim();

export async function GET() {
  const url = siteConfig.url;
  const { email } = await getSiteContact();
  const initiatives = await getAllInitiatives();

  const groups = PROJECT_TYPES.map((t) => {
    const items = initiatives.filter((i) => i.projectType === t.value);
    if (!items.length) return "";
    const lines = items.map((i) => `- [${i.title}](${url}/our-initiatives/${i.slug}): ${i.region}${i.status === "completed" ? " (completed)" : " (ongoing)"}`);
    return `### ${t.title}\n\n${lines.join("\n")}`;
  }).filter(Boolean);

  const body = `# Sparsh Trust

> ${clean(hero.text)}

${about.paragraphs.map(clean).join("\n\n")}

## Pages

${PAGES.map(([name, path, text]) => `- [${name}](${url}${path}): ${text}`).join("\n")}

## Initiatives

${groups.join("\n\n")}

## Contact

- Email: ${email}
- Contact form: ${url}/contact
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
