import MediaList from "@/components/media/MediaList";
import Support from "@/components/team/Support";
import PageHero from "@/components/ui/PageHero";
import { mediaHero } from "@/lib/content/media-coverage";
import { getMediaItems } from "@/sanity/lib/media";
import { buildMetadata } from "@/lib/metadata";

export const generateMetadata = () =>
  buildMetadata({
  title: "Media Coverage - Sparsh Trust",
  description:
    "See how the media has featured Sparsh Trust and the work we do to raise awareness about social problems in rural and urban areas.",
  path: "/media-coverage",
});

export default async function MediaCoverage() {
  const items = await getMediaItems();
  return (
    <main>
      <PageHero id="media-hero-title" title={mediaHero.title} text={mediaHero.text} />
      <MediaList items={items} />
      <Support tone="cream" />
    </main>
  );
}
