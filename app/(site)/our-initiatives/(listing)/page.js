import InitiativesExplorer from "@/components/initiatives/InitiativesExplorer";
import PageHero from "@/components/ui/PageHero";
import { initiativesHero } from "@/lib/content/initiatives";
import { PROJECT_STATUSES, PROJECT_TYPES } from "@/lib/initiative-options";
import { buildMetadata } from "@/lib/metadata";
import { getAllInitiatives } from "@/sanity/lib/initiatives";

export const metadata = buildMetadata({
  title: "Initiatives - Sparsh Trust",
  description:
    "Explore Sparsh Trust's projects in nutrition, education, medical care, vocational training, infrastructure and animal welfare across Gujarat and Maharashtra.",
  path: "/our-initiatives",
});

// ?type=animal-welfare&status=ongoing opens the listing already filtered (unknown values fall back to "all")
const pick = (value, list) => (list.some((o) => o.value === value) ? value : "all");

export default async function Initiatives({ searchParams }) {
  const [items, params] = await Promise.all([getAllInitiatives(), searchParams]);
  return (
    <main>
      <PageHero id="initiatives-hero-title" title={initiativesHero.title} text={initiativesHero.text} />
      <InitiativesExplorer items={items} initialType={pick(params.type, PROJECT_TYPES)} initialStatus={pick(params.status, PROJECT_STATUSES)} />
    </main>
  );
}
