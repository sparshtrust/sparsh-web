import { PortableText } from "next-sanity";
import { StoryPhoto } from "./StoryPhotos";
import StoryStats from "./StoryStats";

// One row of the details story: small square-bulleted label on the left, its blocks stacked on the right.

const copy = {
  block: { normal: ({ children }) => <p>{children}</p> },
  list: {
    bullet: ({ children }) => <ul className="grid list-disc gap-8 pl-[1.2em]">{children}</ul>,
    number: ({ children }) => <ol className="grid list-decimal gap-8 pl-[1.4em]">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <a href={value?.href} className="font-medium underline underline-offset-4 hover:no-underline" {...(/^https?:/.test(value?.href || "") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    ),
  },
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

/** 1 photo: full width. 2: side by side. 3: one full-width on top, two below. 4: a 2 x 2 grid. (Up to 4 are shown.) */
function Photos({ images, shape }) {
  const list = images.slice(0, 4);
  if (list.length === 1) return <StoryPhoto photo={list[0]} ratio={FULL} sizes={FULL_SIZES} />;
  return (
    <div className="grid grid-cols-2 gap-[max(8px,calc(11.3*var(--u)))]">
      {list.map((p, i) => {
        const wide = list.length === 3 && i === 0;
        return <StoryPhoto key={p.key} photo={p} ratio={wide ? FULL : PAIR[shape] || PAIR.wide} sizes={wide ? FULL_SIZES : HALF_SIZES} className={wide ? "col-span-2" : ""} />;
      })}
    </div>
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
        <div className="quote font-display text-[max(27px,calc(42*var(--u)))] font-normal leading-[1.1] max-mob:text-[clamp(24px,6.4vw,30px)] [&_p+p]:mt-[1.1em] [&_strong]:font-bold">
          <PortableText value={block.body} components={large} />
        </div>
      );
    case "photos":
      return <Photos images={block.images} shape={block.shape} />;
    case "stats":
      return <StoryStats items={block.items} />;
    default:
      return null;
  }
}

/** `children` replaces the blocks (used by the Visual story row). */
export default function StoryRow({ id, label, blocks = [], children }) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="grid grid-cols-[minmax(0,1fr)_minmax(0,63.57%)] items-start max-tab:grid-cols-1 max-tab:gap-[18px]">
      <h2 id={`${id}-label`} className="text-badge leading-none">
        <Eyebrow>{label}</Eyebrow>
      </h2>
      {/* Blocks sit 72px apart; a headline and the text right after it read as one intro, 24px apart */}
      <div className="flex min-w-0 flex-col gap-72 max-mob:gap-[32px] [&>.lead:first-child]:[text-box:trim-start_cap_alphabetic] [&>.copy:first-child]:[text-box:trim-start_cap_alphabetic] [&>.quote:first-child]:[text-box:trim-start_cap_alphabetic] [&>.lead+.copy]:-mt-48 max-mob:[&>.lead+.copy]:-mt-[16px]">
        {children ?? blocks.map((b) => <Block key={b.key} block={b} />)}
      </div>
    </section>
  );
}
