// Media Coverage page: the hero text, plus the original press items. The items now live in Sanity Studio (Media Coverage);
// the list below is only a fallback for an empty dataset, and the source for scripts/seed-media.mjs.
export const mediaHero = {
  // One entry per line of the heading
  title: ["See what the media has", "to say about us."],
  text: "Sparsh has featured in the media multiple times for the work we have done. This has helped us create awareness about the current social problems in rural as well as urban areas.",
};

// Built-in fallback, shown only until the first item is added in Sanity Studio (Media Coverage). Dates are YYYY-MM-DD.
// Newest first. Images live in /public/images/media (w/h = real pixel size, used by the preview).
const img = (n, w, h, alt) => ({ src: `/images/media/media-${n}.webp`, w, h, alt });

export const mediaItems = [
  { date: "2026-03-06", title: "Damanganga Times & Divya Bhaskar", text: "Bhairav Mukti Dham, a crematorium for small animals, was built by Sparsh to provide a dignified and compassionate farewell to community animals and pets.", image: img("01", 1400, 898, "Damanganga Times and Divya Bhaskar clipping about Bhairav Mukti Dham") },
  { date: "2025-05-20", title: "Divya Bhaskar", text: "Sparsh in collaboration with Pardi Nagarpalika organised a deworming and vaccination camp for community dogs in order to create awareness and promote a healthy street population.", image: img("02", 713, 542, "Divya Bhaskar clipping about the Pardi dog vaccination camp") },
  { date: "2025-03-03", title: "Divya Bhaskar", text: "Sparsh was recognised for the novel initiative it undertook using music as a means to encourage and build confidence in children from tribal belts of Gujarat.", image: img("03", 908, 803, "Divya Bhaskar clipping about the music initiative for tribal children") },
  { date: "2024-10-09", title: "Divya Bhaskar", text: "Sparsh received media attention for promoting the importance of physical fitness by organising training for 10,000 students in tribal areas of Gujarat.", image: img("04", 916, 699, "Divya Bhaskar clipping about fitness training for 10,000 students") },
  { date: "2021-05-07", title: "Dailyhunt", text: "Dailyhunt appreciated Sparsh for the help in providing an oxygen generating unit to the Community Health Centre in Kaprada Taluka.", image: img("05", 720, 1130, "Dailyhunt article about the oxygen generating unit in Kaprada") },
  { date: "2020-12-24", title: "Karjat Varta", text: "Karjat Varta highlighted Sparsh for the distribution of 200 kits of essential necessities to the needy citizen of Matheran.", image: img("06", 1005, 1024, "Karjat Varta clipping about essential kits distributed in Matheran") },
  { date: "2020-12-28", title: "Mid-Day", text: "Mid-day highlights Sparsh as the recipient of all the proceeds, of the book 'I Came Across A Lighthouse' by Shantanu Naidu, as donations.", image: img("07", 488, 959, "Mid-Day article about the book I Came Across A Lighthouse") },
  { date: "2015-12-28", title: "Pudhari", text: "Sparsh was featured in Pudhari for its efforts in digitising 18 Zilla Parishad schools at Goveli in Kalyan Taluka.", image: img("08", 1024, 528, "Pudhari clipping about digitised Zilla Parishad schools") },
  { date: "2015-05-04", title: "The Voice of Malabar Hills", text: "The Voice of Malabar Hills spoke about Maharshi and Rutu for their efforts to take care of and provide shelter to injured Pigeons, Parrots and Squirrels.", image: img("09", 1024, 892, "The Voice of Malabar Hills clipping about Maharshi and Rutu") },
  { date: "2008-12-28", title: "DNA", text: "Maharshi and Rutu were featured in DNA for their efforts for helping the community with vaccination and sterilisation of dogs.", image: img("10", 581, 1024, "DNA clipping about the dog vaccination and sterilisation work") },
];
