import SectionIntro from "@/components/ui/SectionIntro";
import { impact } from "@/lib/content/home";
import ImpactStats from "./ImpactStats";

export default function Impact() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-title"
      className="min-h-919 max-mob:min-h-0 bg-primary-white bg-[url('/backgrounds/impact.svg')] bg-center py-[var(--section-pad)] text-primary-green [background-size:max(100%,calc(2010*var(--u)))_auto]"
    >
      <SectionIntro
        tone="green"
        badge={impact.badge}
        titleId="impact-title"
        // Phones: sized so the title keeps to its two lines
        className="max-mob:[&_h2]:text-[min(6.9vw,30px)]"
        title={
          <>
            Our Impact,
            <br />
            In Numbers &amp; Stories.
          </>
        }
      />
      <ImpactStats stats={impact.stats} />
    </section>
  );
}