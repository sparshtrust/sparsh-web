import Badge from "@/components/ui/Badge";
import NoiseBackground from "@/components/ui/NoiseBackground";
import { journey } from "@/lib/content/our-story";
import JourneyTimeline from "./JourneyTimeline";

// Dark section: heading, then the interactive timeline (client component) beside a photo.
export default function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative isolate bg-primary-green py-[var(--section-pad)]">
      <NoiseBackground />
      <div className="container-site flex flex-col items-start gap-24 max-mob:gap-16">
        <Badge>{journey.badge}</Badge>
        <h2 id="journey-title">
          Milestones That
          <br />
          Shaped Our Path.
        </h2>
      </div>
      <JourneyTimeline milestones={journey.milestones} image={journey.image} />
    </section>
  );
}
