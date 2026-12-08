import { PortableText } from "next-sanity";
import CountUp from "@/components/ui/CountUp";
import { StoryPhoto } from "./StoryPhotos";

// One row of the details story: small square-bulleted label on the left, its blocks stacked on the right.

const copy = {
  block: { normal: ({ children }) => <p>{children}</p> },
  list: { bullet: ({ children }) => <ul className="grid list-disc gap-8 pl-[1.2em]">{children}</ul> },
};
const large = { block: { normal: ({ children }) => <p>{children}</p> } };

const PAIR = { wide: "528 / 330", tall: "528 / 500" };
const FULL = "1068 / 625";
const HALF_SIZES = "(max-width: 1000px) 45vw, 540px";
const FULL_SIZES = "(max-width: 1000px) 90vw, 1070px";

export function Eyebrow({ children, className = "" }) {
  return (
    <span className={`inline-flex min-h-[1.1em] items-center gap-8 font-display text-badge font-bold uppercase leading-[1.1] ${className}`}>
      <span aria-hidden="true" className="block size-[max(6px,calc(8*var(--u)))] shrink-0 bg-current" />
      <span className="trim-caps">{children}</span>
    </span>
  );
}

function Photos({ images, shape }) {
  if (images.length === 1) return <StoryPhoto photo={images[0]} ratio={FULL} sizes={FULL_SIZES} />;
  return (
    <div className="grid grid-cols-2 gap-[max(8px,calc(11.3*var(--u)))]">
      {images.map((p, i) => {
        // An odd one out at the end spans the full row
        const wide = i === images.length - 1 && images.length % 2 === 1;
        return <StoryPhoto key={p.key} photo={p} ratio={wide ? FULL : PAIR[shape] || PAIR.wide} sizes={wide ? FULL_SIZES : HALF_SIZES} className={wide ? "col-span-2" : ""} />;
      })}
    </div>
  );
}

function Stats({ items }) {
  return (
    <ul
      style={{ "--cols": items.length }}
      className="grid grid-cols-[repeat(var(--cols),minmax(0,1fr))] rounded-24 border border-primary-green max-mob:grid-cols-1 max-mob:rounded-[16px]"
    >
      {items.map((s) => (
        <li
          key={s.key}
          className="flex min-h-338 min-w-0 flex-col justify-between gap-24 p-40 not-first:border-l not-first:border-primary-green max-tab:min-h-[220px] max-tab:p-[22px] max-mob:min-h-0 max-mob:gap-[18px] max-mob:p-[20px] max-mob:not-first:border-t max-mob:not-first:border-l-0"
        >
          <p className="font-display text-[max(36px,calc(64*var(--u)))] font-bold leading-[1.1]">
            <CountUp value={s.value} />
          </p>
          <div className="grid gap-16 leading-[1.4] max-mob:gap-[8px]">
            <h3 className="font-sans text-[max(14px,calc(18*var(--u)))] font-bold tracking-[-0.5px]">{s.title}</h3>
            {s.text && <p className="text-[max(13px,calc(16*var(--u)))] text-primary-green/80 max-mob:text-[15px]">{s.text}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Block({ block }) {
  switch (block.type) {
    case "lead":
      return <p className="lead font-display text-[max(32px,calc(54*var(--u)))] font-semibold leading-[1.1] break-words whitespace-pre-line max-mob:text-[clamp(26px,6.8vw,34px)]">{block.text}</p>;
    case "text":
      return (
        <div className="copy grid gap-[1em] text-[max(14px,calc(18*var(--u)))] leading-[1.4] text-justify max-tab:text-[16px] max-tab:text-left">
          <PortableText value={block.body} components={copy} />
        </div>
      );
    case "quote":
      return (
        <div className="font-display text-[max(27px,calc(42*var(--u)))] font-normal leading-[1.1] max-mob:text-[clamp(24px,6.4vw,30px)] [&_p+p]:mt-[1.1em] [&_strong]:font-bold">
          <PortableText value={block.body} components={large} />
        </div>
      );
    case "photos":
      return <Photos images={block.images} shape={block.shape} />;
    case "stats":
      return <Stats items={block.items} />;
    default:
      return null;
  }
}

/** `children` replaces the blocks (used by the Visual story row). */
export default function StoryRow({ id, label, blocks = [], children }) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="grid grid-cols-[minmax(0,1fr)_minmax(0,63.57%)] items-start max-tab:grid-cols-1 max-tab:gap-[18px]">
      <h2 id={`${id}-label`} className="leading-none">
        <Eyebrow>{label}</Eyebrow>
      </h2>
      {/* Blocks sit 72px apart; a headline and the text right after it read as one intro, 24px apart */}
      <div className="flex min-w-0 flex-col gap-72 max-mob:gap-[32px] [&>.lead+.copy]:-mt-48 max-mob:[&>.lead+.copy]:-mt-[16px]">
        {children ?? blocks.map((b) => <Block key={b.key} block={b} />)}
      </div>
    </section>
  );
}
