import Image from "next/image";
import Badge from "@/components/ui/Badge";
import { belief } from "@/lib/content/our-story";

// Cream section: photo on the left, badge + title + copy + pull quote on the right.
// Height = Figma's 900px (scales with width), but never taller than the viewport and never under 600px,
// so on short desktop screens it fits one view instead of scrolling. Phones: natural height.
export default function Belief() {
  return (
    <section
      id="belief"
      aria-labelledby="belief-title"
      className="flex min-h-[var(--belief-h)] items-center rounded-42 bg-primary-white bg-[url('/backgrounds/seed-a.svg')] bg-center py-[var(--belief-pad)] text-primary-green [--belief-h:clamp(600px,100svh,calc(900*var(--u)))] [--belief-pad:max(40px,calc(80*var(--u)))] [background-size:max(100%,calc(2010*var(--u)))_auto] max-mob:block max-mob:min-h-0 max-mob:rounded-[22px] max-mob:py-[var(--section-pad)]"
    >
      <div className="container-site grid grid-cols-2 items-center max-mob:flex max-mob:flex-col max-mob:items-stretch max-mob:gap-32">
        {/* Figma: two equal halves. The photo keeps its 680/740 ratio from the section height (740 of 900) and sits at the left of its half; the text starts exactly at the centre line. */}
        <div className="relative aspect-[680/740] h-[calc(var(--belief-h)-2*var(--belief-pad))] max-w-full justify-self-start overflow-hidden rounded-24 max-mob:aspect-[4/3] max-mob:h-auto">
          <Image
            src={belief.image.src}
            alt={belief.image.alt}
            fill
            sizes="(max-width: 680px) 100vw, 50vw"
            className="object-cover [object-position:48%_center]"
          />
        </div>

        <div className="flex max-w-[calc(723*var(--u))] flex-col items-start gap-24 max-tab:pl-32 max-mob:max-w-none max-mob:pl-0 max-mob:gap-16">
          <Badge tone="green">{belief.badge}</Badge>
          <h2 id="belief-title">{belief.title}</h2>
          {belief.paragraphs.map((p) => (
            <p key={p.slice(0, 30)} className="text-[max(14px,calc(18*var(--u)))] leading-[1.4] text-justify max-tab:text-left">{p}</p>
          ))}
          <blockquote className="font-display text-[max(18px,calc(22*var(--u)))] font-medium leading-[1.4]">{belief.quote}</blockquote>
        </div>
      </div>
    </section>
  );
}
