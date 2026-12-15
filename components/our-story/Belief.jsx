import Image from "@/components/ui/ImageSpinner";
import Badge from "@/components/ui/Badge";
import { belief } from "@/lib/content/our-story";

// Cream section: photo on the left, badge + title + copy + pull quote on the right.
// Height = Figma's 900px (scales with width), but never taller than the viewport and never under 600px,
// so on short desktop screens it fits one view instead of scrolling. Phones: natural height.
// Up to 1000px it stacks: badge, photo, then title + copy (the text wrapper uses `contents` so the badge can sit above the photo).
export default function Belief() {
  return (
    <section
      id="belief"
      aria-labelledby="belief-title"
      className="flex min-h-[var(--belief-h)] items-center rounded-42 bg-primary-white bg-[url('/backgrounds/paper-tile.png')] bg-[length:512px_512px] py-[var(--belief-pad)] text-primary-green [--belief-h:clamp(600px,100svh,calc(900*var(--u)))] [--belief-pad:max(40px,calc(80*var(--u)))] max-tab:block max-tab:min-h-0 max-tab:py-[var(--section-pad)] max-mob:rounded-[22px]"
    >
      <div className="container-site grid grid-cols-2 items-center max-tab:flex max-tab:flex-col max-tab:items-stretch max-tab:gap-24 max-mob:gap-16">
        {/* Figma: two equal halves. The photo keeps its 680/740 ratio from the section height (740 of 900) and sits at the left of its half; the text starts exactly at the centre line. */}
        <div className="relative aspect-[680/740] h-[calc(var(--belief-h)-2*var(--belief-pad))] max-w-[calc(100%-32px)] justify-self-start overflow-hidden rounded-24 max-tab:order-2 max-tab:my-8 max-tab:aspect-[16/10] max-tab:h-auto max-tab:w-full max-tab:max-w-none max-mob:aspect-[4/3]">
          <Image
            src={belief.image.src}
            alt={belief.image.alt}
            fill
            sizes="(max-width: 1000px) 100vw, 50vw"
            quality={90}
            className="object-cover [object-position:48%_center]"
          />
        </div>

        <div className="flex max-w-[calc(723*var(--u))] flex-col items-start gap-24 max-tab:contents">
          <Badge tone="green" className="max-tab:order-1 max-tab:self-start">{belief.badge}</Badge>
          <h2 id="belief-title" className="max-tab:order-3">{belief.title}</h2>
          {belief.paragraphs.map((p) => (
            <p key={p.slice(0, 30)} className="text-[max(14px,calc(18*var(--u)))] leading-[1.4] text-justify max-tab:order-3 max-tab:text-left">{p}</p>
          ))}
          <blockquote className="font-display text-[max(18px,calc(22*var(--u)))] font-medium leading-[1.4] max-tab:order-3">{belief.quote}</blockquote>
        </div>
      </div>
    </section>
  );
}
