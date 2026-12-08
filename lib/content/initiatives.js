// Built-in initiative cards (Figma placeholders), shown only while Sanity has no initiatives yet.
// `crop` = [x, y, w, h] of the image inside the 542x558 card frame (Figma px). `lines` = manual title line breaks.
// `highlight` = home card always shows its type tag + dove badge. Vrindavan appears twice to fill the home carousel like the Figma.
export const initiatives = [
  { slug: "vrindavan", title: "Vrindavan", image: "/images/initiatives/vrindavan.webp", crop: [-49.9, -41.19, 619.695, 826.259], region: "Gujarat", projectType: "animal-welfare", status: "ongoing", highlight: true, pin: "/icons/pin-lime.svg" },
  { slug: "sankalp-computer-lab", title: "Sankalp Computer Lab", lines: ["Sankalp", "Computer Lab"], image: "/images/initiatives/sankalp-computer-lab.webp", crop: [-3, 0, 548, 559], region: "Gujarat", projectType: "human-welfare", status: "completed" },
  { slug: "annapurna", title: "Annapurna", image: "/images/initiatives/annapurna.webp", crop: [0, -134.31, 542, 692.31], region: "Gujarat | Maharashtra", projectType: "human-welfare", status: "completed" },
  { slug: "food-kit-distribution", title: "Food Kit Distribution", lines: ["Food Kit", "Distribution"], image: "/images/initiatives/food-kit-distribution.webp", crop: [-426, -1, 1394, 644], region: "Gujarat", projectType: "human-welfare", status: "completed" },
  { slug: "vrindavan", title: "Vrindavan", image: "/images/initiatives/vrindavan.webp", crop: [-49.9, -41.19, 619.695, 826.259], region: "Gujarat", projectType: "animal-welfare", status: "ongoing", highlight: true },
  { slug: "the-storeroom-project", title: "The Storeroom Project", lines: ["The Storeroom", "Project"], image: "/images/initiatives/storeroom-project.webp", crop: [-349, -1, 1240, 560], region: "Gujarat | Maharashtra", projectType: "human-welfare", status: "ongoing", highlight: true },
];

// Initiatives listing page (/initiatives)
export const initiativesHero = {
  title: ["Our vision is a healthy and", "compassionate community."],
  text: "We have undertaken projects in areas of nutrition, education, medical care, vocational training, infrastructure development, environmentally friendly and sustainable energy solutions to promote and achieve this vision for the benefit of human beings, animals and birds.",
};
