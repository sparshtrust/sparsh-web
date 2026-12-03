import Crop from "@/components/ui/Crop";
import SectionIntro from "@/components/ui/SectionIntro";
import { storiesIntro } from "@/lib/content/home";
import { getStories } from "@/sanity/lib/stories";
import StoriesCarousel from "./StoriesCarousel";
import StoriesVideo from "./StoriesVideo";

// Background video: put the file in /public/videos and set its path here (e.g. "/videos/stories.mp4").
const VIDEO = null;

export default async function Stories() {
  const stories = await getStories();
  return (
    <section
      id="media"
      aria-labelledby="stories-title"
      className="relative isolate min-h-1110 overflow-clip py-[var(--section-pad)] max-mob:min-h-0"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden bg-primary-green">
        <div className="absolute inset-0 blur-[4px]">
          <Crop src="/images/stories/stories-bg.webp" frame={[1920, 1110]} box={[-50, 0, 2019, 1334]} sizes="100vw" />
          {VIDEO && <StoriesVideo src={VIDEO} />}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-green" />
      </div>
      <SectionIntro badge={storiesIntro.badge} title={storiesIntro.title} titleId="stories-title" />
      <StoriesCarousel items={stories} />
    </section>
  );
}