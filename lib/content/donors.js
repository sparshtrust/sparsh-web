// Static content for the Our Donors page. Will move to Sanity later.
export const donorsHero = {
  // One entry per line of the heading
  title: ["Every Act of Compassion", "Creates a Ripple"],
  text: "Whether it's an individual donation, a long-term partnership, or corporate support, every contribution becomes part of a larger story of hope. We are proud to work alongside people and organizations whose compassion helps us create meaningful and sustainable impact across every initiative.",
};

// 11 logos exist so far; the wall repeats them to fill 25 slots (5 x 5). Replace with real donor data later.
const LOGO_COUNT = 11;
const logo = (i) => `/images/donors/donor-${String((i % LOGO_COUNT) + 1).padStart(2, "0")}.webp`;

export const donorWall = {
  title: "Our donors",
  items: Array.from({ length: 25 }, (_, i) => ({ name: "Sparsh donor partner", logo: logo(i * 3) })),
};
