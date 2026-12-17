import { contactInfo, socialLinks as builtIn } from "@/lib/content/contact";
import { getSeoData } from "./seo";

// Display details for the networks that have their own field in Site Settings
const NETWORKS = {
  instagram: { label: "Instagram", rowLabel: "Follow us on Instagram" },
  facebook: { label: "Facebook", rowLabel: "Follow us on Facebook" },
};

// "https://www.instagram.com/sparshtrust/" -> "sparshtrust"
const handleOf = (href) => {
  try {
    return new URL(href).pathname.split("/").filter(Boolean).pop() || new URL(href).hostname;
  } catch {
    return href;
  }
};

/** The site's contact details: { email, phone?, socialLinks: [{ key, label, rowLabel, handle, href }] }.
 *  Taken from Site Settings in Studio (Organisation tab); whatever is left empty there uses the built-in value.
 *  Shown on the Contact page and the footer, written into the legal pages and emails, and sent to search engines.
 *  Refreshed at most once a minute. */
export async function getSiteContact() {
  const { settings } = await getSeoData();
  const socialLinks = builtIn.map((s) => {
    const href = settings[s.key]?.trim();
    return href ? { ...s, ...NETWORKS[s.key], href, handle: handleOf(href) } : s;
  });
  return { email: settings.email?.trim() || contactInfo.email, phone: settings.phone, socialLinks };
}
