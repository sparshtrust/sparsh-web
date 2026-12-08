// Initiative filter values, shared by the Sanity schema and the website (kept free of Sanity imports so the browser bundle stays small).
export const PROJECT_TYPES = [
  { title: "Human Welfare", value: "human-welfare" },
  { title: "Animal Welfare", value: "animal-welfare" },
];
export const PROJECT_STATUSES = [
  { title: "Ongoing", value: "ongoing" },
  { title: "Completed", value: "completed" },
];

export const typeLabel = (value) => PROJECT_TYPES.find((t) => t.value === value)?.title || "";
