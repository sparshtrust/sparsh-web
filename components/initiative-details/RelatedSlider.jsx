"use client";

import { useRef, useState } from "react";
import ProjectCard from "@/components/initiatives/ProjectCard";
import CarouselArrow from "@/components/ui/CarouselArrow";

// Phone slider arrows: outlined circles, same as the stats slider above it
const arrow = "border-[1.5px] border-primary-green bg-transparent! shadow-none!";

/**
 * "Explore more initiatives": a 4-column grid on desktop, 2 columns on tablet, and on mobile a swipeable slider
 * (centred card full size, neighbours a little smaller peeking on both sides) with arrows and dots that wrap around
 * at either end, like the stats slider.
 */
export default function RelatedSlider({ items }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);
  const n = items.length;

  const step = () => {
    const kids = track.current?.children;
    return kids?.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : 0;
  };
  const go = (i) => track.current?.scrollTo({ left: step() * ((i + n) % n), behavior: "smooth" });
  const onScroll = () => {
    const s = step();
    if (s) setCurrent(Math.min(n - 1, Math.max(0, Math.round(track.current.scrollLeft / s))));
  };

  return (
    <>
      <ul className="mt-72 grid grid-cols-4 gap-25 max-tab:grid-cols-2 max-tab:gap-[16px] max-mob:hidden">
        {items.map((r) => (
          <li key={r.id}>
            <ProjectCard item={r} />
          </li>
        ))}
      </ul>

      <div className="hidden max-mob:mt-[12px] max-mob:block">
        <ul
          ref={track}
          onScroll={onScroll}
          aria-label="More initiatives"
          className="-mx-[var(--gutter)] flex snap-x snap-mandatory items-center gap-[12px] overflow-x-auto overflow-y-hidden overscroll-x-contain py-[16px] px-[calc((100vw-var(--cw))/2)] [--cw:min(76vw,372px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((r, i) => (
            <li
              key={r.id}
              className={`w-[var(--cw)] shrink-0 snap-center snap-always transition-transform duration-500 ease-out motion-reduce:transition-none ${i === current ? "scale-100" : "scale-[0.86]"}`}
            >
              <ProjectCard item={r} ratio="aspect-[544/500]" shadow={false} />
            </li>
          ))}
        </ul>
        {n > 1 && (
          <div className="mt-[24px] flex items-center justify-center gap-[22px]">
            <CarouselArrow direction="previous" subject="initiative" className={arrow} onClick={() => go(current - 1)} />
            <div aria-hidden="true" className="flex items-center gap-[5px]">
              {items.map((r, i) => (
                <span key={r.id} className={`h-[5px] rounded-full transition-all duration-300 ${i === current ? "w-[11px] bg-primary-green" : "w-[5px] bg-primary-green/50"}`} />
              ))}
            </div>
            <CarouselArrow direction="next" subject="initiative" className={arrow} onClick={() => go(current + 1)} />
          </div>
        )}
      </div>
    </>
  );
}
