export const slugify = (s) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Footer "Explore Initiatives" directory (4 columns)
export const directory = [
  ["Annapurna", "Vocational Training", "Food Kit Distribution", "The Storeroom Project", "Project Annadata"],
  ["Distrbution Drives", "Vanraj Gyan Mandir", "Bond Beyond Words", "Vrindavan", "Balashram"],
  ["Sakhi", "Paw Garage", "Sankalp Computer Lab", "Lakshya", "Medical and Foster Care"],
  ["Sankalp Tailoring Unit & Workshop", "Onsite Treatment and Emergency Care", "Infrastructure Development (Human)"],
];

export const footerCta = {
  text: "Support people, animals, education, healthcare, and community development through one trusted organization.",
  button: { label: "Get In Touch", href: "/contact" },
};

export const footerLinks = [
  { title: "Quick Links", links: [{ label: "Our Story", href: "/our-story" }, { label: "Our Team", href: "/our-team" }, { label: "Initiatives", href: "/initiatives" }, { label: "Donors", href: "/our-donors" }] },
  { title: "Quick Links", hiddenTitle: true, links: [{ label: "Media", href: "/media-coverage" }, { label: "Contact", href: "/contact" }] },
  { title: "Company", links: [{ label: "Privacy policy", href: "/privacy-policy" }, { label: "Terms & Condition", href: "/terms-and-conditions" }] },
];