import Image from "@/components/ui/ImageSpinner";
import ArrowLink from "@/components/ui/ArrowLink";
import SectionIntro from "@/components/ui/SectionIntro";
import { focusAreas } from "@/lib/content/our-story";

// Cream section: centred intro, then two large photo cards (Human / Animal welfare).
// Each card has a text link with the site arrow hover; it is stretched so the whole card is clickable.
export default function FocusAreas() {
  return (
    <section
      id="focus-areas"
      aria-labelledby="focus-title"
      className="bg-primary-white bg-[url('/backgrounds/paper-tile.png')] bg-[length:512px_512px] py-[var(--section-pad)] text-primary-green"
    >
      <SectionIntro
        tone="green"
        badge={focusAreas.badge}
        titleId="focus-title"
        title={
          <>
            Creating Impact Across People,
            <br className="max-mob:hidden" /> Animals, and Communities.
          </>
        }
      />
      <ul className="container-site mt-72 grid grid-cols-2 gap-24 max-mob:mt-32 max-mob:grid-cols-1">
        {focusAreas.areas.map((a) => (
          <li
            key={a.title}
            // "group/card" so only the photo zoom reacts to the card; the link keeps its own hover
            className="group/card relative isolate flex h-[calc(414*var(--u))] flex-col items-center justify-end gap-20 overflow-hidden rounded-[18px] border-2 border-white bg-lime px-24 pb-32 text-primary-white max-mob:h-[340px]"
          >
            {/* Wrapper holds the static framing (zoom on the subject); the image inside keeps the hover zoom */}
            <div
              className="absolute inset-0 -z-10"
              style={a.image.zoom ? { transform: `scale(${a.image.zoom.scale})`, transformOrigin: a.image.zoom.origin } : undefined}
            >
              <Image
                src={a.image.src}
                alt={a.image.alt}
                fill
                sizes="(max-width: 680px) 100vw, 50vw"
                quality={90}
                style={{ objectPosition: a.image.position }}
                className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
              />
            </div>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[60%] bg-gradient-to-b from-transparent to-primary-green/90" />
            <h3 className="font-display text-[max(28px,calc(42*var(--u)))] font-bold leading-none">{a.title}</h3>
            <ArrowLink href={a.href} stretch className="font-sans!">
              {focusAreas.linkLabel}
            </ArrowLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
