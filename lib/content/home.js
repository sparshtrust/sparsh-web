// Static content for the Home page. Will move to Sanity later.
export const hero = {
  title: "One Act of Kindness Can Create a Lifetime of Impact.",
  text: "Driven by the belief that compassion grows when shared, Sparsh Trust supports initiatives that uplift lives, strengthen communities, and create meaningful impact across society.",
  cta: { label: "Our Initiatives", href: "/our-initiatives" },
};

// Collage photos: frame = visible frame, box = image placement inside it, x/y = centre on the 1920 frame
export const heroCollage = [
  { src: "/images/home/collage-1.webp", frame: [164.8, 103], box: [0, -7.32, 168.283, 112.671], x: 1184.4, y: 845 },
  { src: "/images/home/collage-2.webp", frame: [192, 120], box: [-0.847, -4.69, 193.794, 129.221], x: 948, y: 865 },
  { src: "/images/home/collage-3.webp", frame: [219.2, 137], box: [-2.5, 0, 224.199, 148.569], x: 816, y: 836 },
  { src: "/images/initiatives/annapurna.webp", frame: [262.4, 164], box: [-1.602, -94.46, 265.024, 353.365], x: 635, y: 798 },
  { src: "/images/home/timeline.webp", frame: [297.6, 186], box: [-1.488, -47.614, 300.576, 400.768], x: 501, y: 752 },
];
export const about = {
  badge: "About Us",
  title: "Our core activities encompass animal & bird welfare as well as human welfare activities.",
  paragraphs: [
    "Sparsh is a public charitable trust founded in 2009 on the principles of “Jivdaya” which means being kind towards all living beings and “helping those who help others”. Sparsh believes in the concept of being a support system for the organisations working in different spheres of human and animal welfare and to encourage them to achieve more in their respective fields of work. ",
    "Sparsh is registered under the Bombay Public Trust Act and all donations to the Trust are exempted under the provision of Section 80G of Income Tax Act. Donations to Sparsh are also classified as CSR under the Companies Act.",
  ],
  cta: { label: "Our Story", href: "/our-story" },
};

export const initiativesIntro = {
  badge: "Initiatives",
  title: "Creating Impact Across People, Animals, and Communities.",
  text: "We have undertaken projects in areas of nutrition, education, medical care, vocational training, infrastructure development, environmentally friendly and sustainable energy solutions to promote and achieve this vision for the benefit of human beings, animals and birds.",
  cta: { label: "View All Initiatives", href: "/our-initiatives" },
};
export const impact = {
  badge: "Impact",
  stats: [
    { value: "15+", title: "Years of Service", text: "Creating meaningful impact through compassion, collaboration, and community-driven initiatives." },
    { value: "120+", title: "Initiatives Supported", text: "Delivering sustainable solutions across education, healthcare, nutrition, and welfare." },
    { value: "250+", title: "Volunteers Engaged", text: "Bringing together compassionate individuals committed to creating lasting change." },
    { value: "75+", title: "NGO & Community Partners", text: "Collaborating with organisations that share our vision for a better tomorrow." },
  ],
};

export const storiesIntro = {
  badge: "Sparsh Stories",
  title: "Real Stories of Compassion, Captured on Camera.",
};

export const team = {
  badge: "Our Team",
  intro: "Two people got together and took a small step in the direction of helping others. That one step turned into another, and another, and all these steps have added up to where we are today.",
  body: [
    "What began with a simple belief in compassion has grown into a movement of care, collaboration, and lasting impact. Guided by purpose and driven by humanity, our founders continue to inspire every initiative that carries the Sparsh mission forward.",
    "Teamwork and collaboration are essential elements of any community and we are privileged to have people who like us believe in it.",
  ],
  cta: { label: "About Team", href: "/our-team" },
};
export const testimonials = {
  badge: "Testimonials",
  // Each testimonial sits with its own photo (crop optional = [x, y, w, h] of the image inside the 828x620 frame, Figma px).
  // Mirrors "Things people have said about our work" on sparshtrust.org/our-donors; only the person's name is shown.
  items: [
    { quote: "I am deeply moved to witness the profound impact of your tireless dedication and unwavering compassion. Your commitment to creating a healthier and more compassionate community is nothing short of inspiring. Through your diverse projects, you are not merely touching lives; you are transforming them. Your holistic approach, inclusive of environmentally friendly and sustainable energy solutions, reflects a deep understanding of the interconnectedness of all beings. As I reflect on the impact of Sparsh, I am reminded of a quote: \"In every gentle touch lies the potential to heal, to uplift, and to inspire.\" Your organisation embodies this truth, demonstrating that through compassion and action, we can create a brighter tomorrow for all. Thank you for your invaluable contributions to our world.", author: "Mr. Haseet Bathiya", src: "/images/home/children-together.webp", label: "Children together", alt: "Four smiling girls with a Sparsh volunteer beside a stream", crop: [-205, -138, 1338, 895] },
    { quote: "I have known the NGO 'Sparsh' for almost 10 years now. Although they are widely known for their animal welfare activities, they also reach out to fulfil other social needs, such as helping children in need of better nutrition, education, etc. The Trustees exude compassion & commitment towards the beneficiaries supported by them and integrity in their dealings with other stakeholders.", author: "Mr. Hoshang Irani", src: "/images/initiatives/annapurna.webp", label: "Annapurna", alt: "Four young children each holding a bowl of food from the Annapurna meals" },
    { quote: "We have known you since the COVID times of 2020. Sparsh and you have been instrumental in helping and stabilising the stray puppies that we had found. You and your organisation have helped us on numerous occasions with the treatment and sterilisation of strays. You have also helped us by taking in and treating rare injured birds. The clinic that you run in Pardi and the work that you do for the strays are very commendable. We are very much obliged to you and we wish you success in the noble cause that you work for.", author: "Mr. Nikhil Khandwala", src: "/images/stories/paw-garage.webp", label: "Paw Garage", alt: "A volunteer's hand gently petting a rescued puppy" },
    { quote: "Sparsh Foundation is one of the best NGOs we have come across. We have been associated with them for nearly 5 years through Mr. & Mrs. Dave. They are extremely committed and passionate about their work in the fields of nutrition, public health, education, etc. in the regions of Gujarat and Maharashtra. Keep up the good work, and all the best for a bright future.", author: "Mr. Vijay Rajpurohit", src: "/images/initiatives/sankalp-computer-lab.webp", label: "Sankalp Computer Lab", alt: "A student receiving a computer course certificate at the Sankalp Computer Lab" },
    { quote: "Mr. & Mrs. Dave are very genuine people, and I have worked with them for over a year now. I am very happy with the way they are managing our philanthropic work! Simple, practical, genuine and impactful.", author: "Ms. Tanya Thackersey", src: "/images/initiatives/food-kit-distribution.webp", label: "Food Kit Distribution", alt: "An elderly man sitting on a cot with a food kit" },
  ],
};

export const donors = {
  badge: "Donors",
  title: "Behind Every Ripple of Change Is a Community That Believes in Compassion.",
  text: "Whether it's an individual donation, a long-term partnership, or corporate support, every contribution becomes part of a larger story of hope. We are proud to work alongside people and organisations whose compassion helps us create meaningful and sustainable impact across every initiative.",
  cta: { label: "Explore Donors", href: "/our-donors" },
};
export const donation = {
  badge: "Donation",
  title: "Let's Create the Next Ripple Together.",
  text: "Every contribution helps us support meaningful initiatives across education, healthcare, nutrition, animal welfare, and community development. Whether you're an individual, family, or organisation, we'll help you find the most meaningful way to contribute.",
  benefits: [
    { title: "Meaningful Impact", text: "Support carefully selected initiatives that create lasting change." },
    { title: "Complete Transparency", text: "Know where your contribution goes and the difference it makes." },
    { title: "Long-Term Commitment", text: "We focus on sustainable solutions, not short-term fixes." },
  ],
};

export const howItWorks = {
  badge: "How It Works",
  title: "A Simple 4-Step Timeline.",
  steps: [
    { title: "1. Connect With Us", text: "Reach out through our contact form or speak with our team to understand our current initiatives and funding needs." },
    { title: "2. Choose a Cause", text: "Support a specific initiative that resonates with you, or contribute towards our broader mission where the need is greatest." },
    { title: "3. Make Your Contribution", text: "We'll guide you through the donation process and provide all the information you need to complete your contribution securely." },
    { title: "4. See Your Impact", text: "Stay connected with updates, stories, and progress from the initiatives your generosity helps make possible." },
  ],
  cta: { label: "Get In Touch", href: "/contact" },
};