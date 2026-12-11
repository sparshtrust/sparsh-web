"use client";

import { useRef, useState } from "react";
import ProjectCard from "@/components/initiatives/ProjectCard";
import Icon from "@/components/ui/Icon";

/**
 * "Explore more initiatives": a 4-column grid on desktop, 2 columns on tablet, and on mobile a swipeable slider
 * (centred card, neighbours peeking on both sides) with outlined arrows and a sliding-thumb track, as in Figma.
 */
export default function RelatedSlider({ items }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);
  const n = items.length;

  const step = () => {
    const card = track.current?.firstElementChild;
    return card ? card.getBoundingClientRect().width + 12 : 0;
  };
  const go = (dir) => track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  const onScroll = () => {
    const s = step();
    if (!s) return;
    setCurrent(Math.min(n - 1, Math.max(0, Math.round(track.current.scrollLeft / s))));
  };

  const arrow =
    "grid size-[48px] flex-none place-items-center rounded-full border border-primary-green text-primary-green transition active:scale-95 focus-visible:outline-primary-green";

  return (
    <>
      <ul className="mt-72 grid grid-cols-4 gap-25 max-tab:grid-cols-2 max-tab:gap-[16px] max-mob:hidden">
        {items.map((r) => (
          <li key={r.id}>
            <ProjectCard item={r} />
          </li>
        ))}
      </ul>

      <div className="hidden max-mob:mt-[28px] max-mob:block">
        <ul
          ref={track}
          onScroll={onScroll}
          aria-label="More initiatives"
          className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-[12px] overflow-x-auto px-[calc((100vw-var(--cw))/2)] [--cw:min(76vw,372px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((r) => (
            <li key={r.id} className="w-[var(--cw)] shrink-0 snap-center">
              <ProjectCard item={r} />
            </li>
          ))}
        </ul>
        <div className="mt-[32px] flex items-center justify-center gap-[24px]">
          <button type="button" onClick={() => go(-1)} aria-label="Previous initiative" className={arrow}>
            <Icon src="/icons/carousel-arrow.svg" className="h-auto w-[12px] rotate-180" />
          </button>
          <div aria-hidden="true" className="relative h-[6px] w-[168px] overflow-hidden rounded-full bg-primary-green/30">
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-primary-green transition-transform duration-300"
              style={{ width: `${100 / n}%`, transform: `translateX(${current * 100}%)` }}
            />
          </div>
          <button type="button" onClick={() => go(1)} aria-label="Next initiative" className={arrow}>
            <Icon src="/icons/carousel-arrow.svg" className="h-auto w-[12px]" />
          </button>
        </div>
      </div>
    </>
  );
}
