import InitiativesExplorer from "@/components/initiatives/InitiativesExplorer";
import PageHero from "@/components/ui/PageHero";
import { initiativesHero } from "@/lib/content/initiatives";
import { buildMetadata } from "@/lib/metadata";
import { getAllInitiatives } from "@/sanity/lib/initiatives";

export const generateMetadata = () =>
  buildMetadata({
  title: "Initiatives - Sparsh Trust",
  description:
    "Explore Sparsh Trust's projects in nutrition, education, medical care, vocational training, infrastructure and animal welfare across Gujarat and Maharashtra.",
  path: "/our-initiatives",
});

// Static (refreshed with the initiatives, at most once a minute). Filters in the address (?type=&status=) are applied in the browser.
export default async function Initiatives() {
  const items = await getAllInitiatives();
  return (
    <main>
      <PageHero id="initiatives-hero-title" title={initiativesHero.title} text={initiativesHero.text} />
      <InitiativesExplorer items={items} />
    </main>
  );
}
