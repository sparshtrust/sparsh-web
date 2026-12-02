import SectionIntro from "@/components/ui/SectionIntro";
import { impact } from "@/lib/content/home";

export default function Impact() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-title"
      className="min-h-919 bg-primary-white bg-[url('/backgrounds/impact.svg')] bg-center py-[var(--section-pad)] text-primary-green [background-size:max(100%,calc(2010*var(--u)))_auto]"
    >
      <SectionIntro
        tone="green"
        badge={impact.badge}
        titleId="impact-title"
        title={
          <>
            Our Impact,
            <br />
            In Numbers &amp; Stories.
          </>
        }
      />
      <dl className="container-site mt-72 grid grid-cols-4 overflow-hidden rounded-24 border-[1.5px] border-primary-green max-mob:mt-32 max-mob:grid-cols-2">
        {impact.stats.map((s) => (
          <div
            key={s.title}
            className="relative flex min-h-450 flex-col justify-end gap-16 p-42 not-first:border-l not-first:border-primary-green max-tab:min-h-245 max-tab:p-22 max-mob:min-h-190 max-mob:gap-10 max-mob:p-16 max-mob:nth-3:border-l-0 max-mob:nth-[n+3]:border-t max-mob:nth-[n+3]:border-primary-green"
          >
            <dt>
              <span className="absolute top-42 left-42 font-display text-[calc(64*var(--u))] font-semibold leading-[1.1] max-tab:top-24 max-tab:left-22 max-mob:top-18 max-mob:left-16 max-mob:text-[40px]">
                {s.value}
              </span>
              <span className="block text-[max(14px,calc(18*var(--u)))] font-bold leading-[1.4] tracking-[-0.5px]">{s.title}</span>
            </dt>
            <dd className="text-primary-green/80 max-mob:text-[13px]">{s.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}