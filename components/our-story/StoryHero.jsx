import CountUp from "@/components/ui/CountUp";
import PageHero from "@/components/ui/PageHero";
import { storyHero } from "@/lib/content/our-story";

// Shared PageHero + a row of four stats.
export default function StoryHero() {
  return (
    <PageHero id="story-hero-title" title={storyHero.title} text={storyHero.text}>
      {/* Phones: 2×2, left column flush with the left edge, right column flush with the right edge. Desktop: row is centred; each stat is left-aligned, with 48px between a divider and the adjacent text */}
      <dl className="mt-56 flex flex-wrap justify-center max-mob:mx-[var(--gutter)] max-mob:mt-40 max-mob:grid max-mob:grid-cols-[auto_auto] max-mob:justify-center max-mob:gap-x-32 max-mob:gap-y-40">
        {storyHero.stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-start gap-4 text-left mob:px-48 mob:first:pl-0 mob:last:pr-0 mob:not-first:border-l mob:not-first:border-white/20"
          >
            <dd className="font-display text-[max(30px,calc(36*var(--u)))] max-mob:text-[42px] font-bold leading-none text-lime">
              <CountUp value={s.value} />
            </dd>
            <dt className="text-[max(12px,calc(14*var(--u)))] text-primary-white/70 max-mob:text-[16px]">{s.label}</dt>
          </div>
        ))}
      </dl>
    </PageHero>
  );
}
