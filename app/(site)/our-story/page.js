import Team from "@/components/home/Team";
import Belief from "@/components/our-story/Belief";
import Donate from "@/components/our-story/Donate";
import FocusAreas from "@/components/our-story/FocusAreas";
import Journey from "@/components/our-story/Journey";
import StoryHero from "@/components/our-story/StoryHero";
import { buildMetadata } from "@/lib/metadata";

export const generateMetadata = () =>
  buildMetadata({
  title: "Our Story - Sparsh Trust",
  description:
    "Founded in 2009 on the principle of Jivdaya, Sparsh Trust has grown from two people and a small step into a movement of compassion across human and animal welfare.",
  path: "/our-story",
});

// Team is reused from the Home page (dark variant here).
export default function OurStory() {
  return (
    <main>
      <StoryHero />
      <Belief />
      <Journey />
      <FocusAreas />
      <Team tone="dark" />
      <Donate />
    </main>
  );
}
