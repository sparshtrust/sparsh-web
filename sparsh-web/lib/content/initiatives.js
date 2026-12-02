// Initiative cards. `crop` = [x, y, w, h] of the image inside the 542x558 card frame (Figma px).
// Optional `hoverTag` (default "Human Welfare", skipped when the card already has a tag).
export const initiatives = [
  { slug: "vrindavan", title: "Vrindavan", image: "/images/initiatives/vrindavan.webp", crop: [-49.9, -41.19, 619.695, 826.259], region: "Gujarat", tag: "Human Welfare", pin: "/icons/pin-lime.svg" },
  { slug: "sankalp-computer-lab", title: "Sankalp Computer Lab", lines: ["Sankalp", "Computer Lab"], image: "/images/initiatives/sankalp-computer-lab.webp", crop: [-3, 0, 548, 559], region: "Gujarat" },
  { slug: "annapurna", title: "Annapurna", image: "/images/initiatives/annapurna.webp", crop: [0, -134.31, 542, 692.31], region: "Gujarat | Maharashtra" },
  { slug: "food-kit-distribution", title: "Food Kit Distribution", lines: ["Food Kit", "Distribution"], image: "/images/initiatives/food-kit-distribution.webp", crop: [-426, -1, 1394, 644], region: "Gujarat" },
  { slug: "vrindavan", title: "Vrindavan", image: "/images/initiatives/vrindavan.webp", crop: [-49.9, -41.19, 619.695, 826.259], region: "Gujarat", dove: true },
  { slug: "the-storeroom-project", title: "The Storeroom Project", lines: ["The Storeroom", "Project"], image: "/images/initiatives/storeroom-project.webp", crop: [-349, -1, 1240, 560], region: "Gujarat | Maharashtra", tag: "Human Welfare", ongoing: true },
];