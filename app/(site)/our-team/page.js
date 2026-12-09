import Founders from "@/components/team/Founders";
import Support from "@/components/team/Support";
import TeamMembers from "@/components/team/TeamMembers";
import PageHero from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/metadata";
import { teamHero } from "@/lib/content/team";

export const generateMetadata = () =>
  buildMetadata({
  title: "Our Team - Sparsh Trust",
  description:
    "Meet the founders, trustees and mentors behind Sparsh Trust - the people whose compassion and teamwork carry every initiative forward.",
  path: "/our-team",
});

export default function OurTeam() {
  return (
    <main>
      <PageHero id="team-hero-title" title={teamHero.title} text={teamHero.text} />
      <Founders />
      <TeamMembers />
      <Support />
    </main>
  );
}
