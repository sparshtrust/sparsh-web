// Static content for the Our Story page. Will move to Sanity later.
export const storyHero = {
  // One entry per line of the heading
  title: ["Every Story Begins ", "With A Purpose."],
  text: "Sparsh Trust was founded on the principle of Jivdaya - being kind towards all living beings. We believe that small acts of kindness create lasting ripples of change across our communities.",
  stats: [
    { value: "15+", label: "Years of Compassion" },
    { value: "120+", label: "Initiatives Supported" },
    { value: "250+", label: "Volunteers" },
    { value: "75+", label: "NGO Partners" },

  ],
};

export const belief = {
  badge: "Our Belief",
  title: "Compassion Is the Foundation of Everything We Do.",
  image: { src: "/images/our-story/belief.webp", alt: "Four smiling girls with a Sparsh volunteer beside a stream" },
  paragraphs: [
    `Sparsh Trust is a public charitable trust founded in 2009 on the principles of “Jivdaya” - being kind towards all living beings and “helping those who help others.” We believe in being a support system for organisations working in different spheres of human and animal welfare.`,
    `Registered under the Bombay Public Trust Act, all donations to the Trust are exempted under Section 80G of Income Tax Act. Our work spans nutrition, education, medical care, vocational training, infrastructure development, and sustainable energy solutions.`,
  ],
  quote: "“When we touch one life with kindness, we set in motion a ripple that reaches far beyond what we can see.”",
};

export const journey = {
  badge: "Our Journey",
  image: { src: "/images/our-story/journey.webp", alt: "Rutu and Maharshi Dave sitting with their dog in the early days of Sparsh" },
  milestones: [
    { year: "2009", title: "Founded on Jivdaya", text: "Sparsh Trust was born from a simple belief - that being kind to all living beings can transform communities. Rutu and Maharshi Dave took their first step, and then another." },
    { year: "2015", title: "Annapurna Begins", text: "Our Sunday Meal Programme launched, feeding 500+ children across 10 villages every week. Local women became the backbone of this initiative, cooking nutritious meals and earning an income." },
    { year: "2018", title: "Expanding Across Villages", text: "Operations expanded to Gujarat & Maharashtra, touching more lives with education, healthcare, and community development programmes. 75+ NGO partners joined our mission." },
    { year: "2022", title: "120+ Initiatives, 250+ Volunteers", text: "From a handful of supporters to a movement of 250+ volunteers. Over 120 initiatives supported across nutrition, education, animal welfare, and sustainable energy." },
    { year: "2024", title: "Growing Into a Movement", text: "Today, Sparsh Trust is more than an organisation - it is a community of compassion. New partnerships, expanded healthcare services, and a deeper commitment to lasting change." },
  ],
};

export const focusAreas = {
  badge: "Initiatives",
  areas: [
    { title: "Human Welfare", href: "/our-initiatives?type=human-welfare", image: { src: "/images/our-story/human-welfare.webp", position: "center 38%", alt: "Four young children each holding a bowl of food" } },
    { title: "Animal Welfare", href: "/our-initiatives?type=animal-welfare", image: { src: "/images/our-story/animal-welfare.webp", position: "center 50%", zoom: { scale: 1.5, origin: "83% 29%" }, alt: "A rescued baby squirrel held in a soft pink cloth" } },
  ],
  linkLabel: "View Initiatives",
};

export const donate = {
  badge: "Donate",
  title: "Your Compassion Can Reach Further Than You Imagine.",
  image: { src: "/images/our-story/donate.webp", alt: "A young girl holding a plate of rice, dal and vegetables" },
  benefits: [
    { label: "Direct Impact", text: "Support carefully selected initiatives that create lasting change." },
    { label: "Full Transparency", text: "Know exactly where your contribution goes and the difference it makes." },
    { label: "Lasting Change", text: "We focus on sustainable solutions, not short-term fixes." },
  ],
  text: "Every contribution helps us support meaningful initiatives across education, healthcare, nutrition, animal welfare, and community development. Whether you're an individual, family, or organisation, there's a meaningful way to give.",
  cta: { label: "Get In Touch", href: "/contact" },
};
