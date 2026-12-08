import { ProjectCardSkeleton } from "@/components/initiatives/ProjectCard";
import PageHero from "@/components/ui/PageHero";
import { initiativesHero } from "@/lib/content/initiatives";

const bar = "skeleton rounded-full";

// Shown while the listing is fetched: the real hero (static text) + a skeleton of the filters and the first 9 cards.
export default function Loading() {
  return (
    <main aria-busy="true">
      <PageHero id="initiatives-hero-title" title={initiativesHero.title} text={initiativesHero.text} />
      <section aria-label="Loading projects" className="rounded-42 bg-primary-white py-[calc(100*var(--u))] max-tab:py-[var(--section-pad)] max-mob:rounded-[22px]">
        <div className="mx-auto grid w-[min(calc(1610*var(--u)),calc(100%-2*var(--gutter)))] grid-cols-[calc(300*var(--u))_1fr] items-start gap-x-[calc(76*var(--u))] max-tab:grid-cols-1 max-tab:gap-y-[20px]">
          <div className="grid gap-[calc(48*var(--u))] max-tab:hidden">
            {[3, 3].map((n, g) => (
              <div key={g} className="grid gap-[calc(22*var(--u))]">
                <span className={`${bar} h-[12px] w-[45%]`} />
                {Array.from({ length: n }, (_, i) => (
                  <span key={i} className={`${bar} h-[16px] ${i ? "w-[60%]" : "w-[75%]"}`} />
                ))}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-[12px] tab:hidden">
            <span className={`${bar} h-[48px]`} />
            <span className={`${bar} h-[48px]`} />
          </div>
          <ul className="grid grid-cols-3 gap-x-[calc(40*var(--u))] gap-y-[calc(48*var(--u))] max-tab:grid-cols-2 max-tab:gap-[20px] max-mob:grid-cols-1 max-mob:gap-[24px]">
            {Array.from({ length: 9 }, (_, i) => (
              <li key={i}>
                <ProjectCardSkeleton />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
