// Static content for the Our Team page. Will move to Sanity later.
export const teamHero = {
  title: ["Every Strong Structure Requires", "Strong Pillars, Here Are Ours."],
  text: "Teamwork and collaboration are essential elements of any community and we are privileged to have people who like us believe in it. Let's introduce you to our founders, other team members and mentors.",
};

// Founder photos. crop = [x, y, w, h] of the image inside its frame (Figma px):
// the first photo is the wide one (frame 760x560), the other two are 368x320. w/h = the file's pixel size (for the lightbox).
export const founders = [
  {
    name: "Maharshi Dave",
    role: "Co-founder & Trustee",
    quote: "“When we empower one woman, one child, one community - we create ripples that reach far beyond what we can see.”",
    bio: [
      "Maharshi Dave is the visionary architect behind Sparsh's growth and long-term impact. As co-founder, he has shaped the organisation's strategy and built partnerships that amplify its reach across underserved communities. His leadership in scaling the Annapurna Sunday Meal Programme has transformed it from a local effort into a movement feeding over 500 children weekly across 10 villages.",
      "From establishing sustainable funding models and forging alliances with local governments, to personally mentoring youth volunteers who carry Sparsh's mission forward - Maharshi proves that lasting change requires both vision and persistence. His unwavering belief that every community deserves dignity and opportunity has made Sparsh a beacon of hope for thousands.",
    ],
    photos: [
      { src: "/images/team-page/maharshi-1.webp", w: 960, h: 1280, alt: "Maharshi Dave holding a rescued calf", crop: [-109, -204, 978, 1304] },
      { src: "/images/team-page/maharshi-2.webp", w: 359, h: 496, alt: "Maharshi Dave smiling", crop: [-4, -30, 377, 520] },
      { src: "/images/team-page/maharshi-3.webp", w: 1400, h: 937, alt: "Maharshi Dave with four smiling girls beside a stream", crop: [-76, -60, 568, 381] },
    ],
  },
  {
    name: "Rutu Dave",
    role: "Co-founder & Trustee",
    quote: "“When we empower one woman, one child, one community - we create ripples that reach far beyond what we can see.”",
    bio: [
      "Rutu Dave brings heart and hands-on dedication to every Sparsh initiative. As co-founder, she has been the driving force behind programmes that directly impact the lives of women and children across rural communities. Her work with the Annapurna Sunday Meal Programme has fed over 500 children weekly across 10 villages.",
      "From training local women as cooks who earn income while feeding their communities, to personally coordinating rescue operations for injured animals - Rutu embodies the Sparsh philosophy that compassion is action. Her ability to connect with people from every walk of life has made Sparsh not just an organisation, but a family.",
    ],
    photos: [
      { src: "/images/team-page/rutu-1.webp", w: 1800, h: 1205, alt: "Rutu Dave and a young girl each holding a rescued baby goat", crop: [-90, -55, 1251, 837] },
      { src: "/images/team-page/rutu-2.webp", w: 355, h: 514, alt: "Rutu Dave on a scooter with a rescued dog", crop: [-12, 0, 393, 570] },
      { src: "/images/team-page/rutu-3.webp", w: 1024, h: 685, alt: "Rutu Dave greeting calves at an animal shelter", crop: [-120, -43, 608, 407] },
    ],
  },
];

// Team members. photo + cutout share the same crop = [x, y, w, h, turn?] inside the 485.862x500.152 portrait frame.
// `turn` (degrees) is for photos that are flipped: rendered as rotate(turn) scaleY(-1).
export const members = [
  {
    name: "Ankit Chopra",
    role: "Real Estate Developer",
    bio: "Ankit Chopra is a Real Estate Developer who loves cricket.\nHe loves architecture and is always looking to plan buildings keeping the environmental impact in mind.\nHe helps us budget and plan all our infrastructure development projects.",
    photo: "/images/team-page/ankit-photo.webp",
    cutout: "/images/team-page/ankit-cutout.webp",
    crop: [-2.34, -79.59, 489.6, 652.8],
  },
  {
    name: "Girish Jain",
    role: "Chartered Accountant & Lawyer",
    bio: "Girish Jain is a qualified Chartered Accountant and a Lawyer. He is a Director of GPJC Solutions Private Limited. His knowledge and guidance on legal and regulatory compliances is highly valuable for us.",
    photo: "/images/team-page/girish-photo.webp",
    cutout: "/images/team-page/girish-cutout.webp",
    crop: [-77.8615, -168.3975, 637.105, 717.707],
  },
  {
    name: "Rajesh Shah",
    role: "Director",
    bio: "Rajesh Shah is the Director of Shah Brothers Ispat Pvt. Ltd. He is associated with a number of charities and designs their best practices and the policies to be followed within their organisation.",
    photo: "/images/team-page/rajesh-photo.webp",
    cutout: "/images/team-page/rajesh-cutout.webp",
    crop: [-64.414, -20.1345, 625.358, 734.725, 178.18],
  },
  {
    name: "Vijay Shah",
    role: "Industrial Project Consultant",
    bio: "Vijay Shah is an Industrial Project Consultant. He has immense knowledge in government and budgetary compliances and oversees all our budgetary compliances.",
    photo: "/images/team-page/vijay-photo.webp",
    cutout: "/images/team-page/vijay-cutout.webp",
    crop: [-54.5345, -11.022, 564.435, 594.874, 179.86],
  },
];

export const teamIntro = { badge: "Our Team", title: "The Heart Behind Sparsh" };

export const support = {
  title: "Your Compassion Can Reach Further Than You Imagine",
  text: "Whether you're an individual, a family, or an organisation, there's a meaningful way to support our mission. Let's work together to create a future built on care, dignity, and hope.",
  cta: { label: "Get In Touch", href: "/contact" },
};
