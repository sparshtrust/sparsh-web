"use client";

import { useRef, useState } from "react";
import CarouselArrow from "@/components/ui/CarouselArrow";
import CountUp from "@/components/ui/CountUp";
import WaveCard from "@/components/ui/WaveCard";

// Phone slider arrows: outlined circles, same as the home page's impact numbers
const arrow = "border-[1.5px] border-primary-green bg-transparent! shadow-none!";

/** Impact numbers inside a story row: one bordered table (1-4 columns) on larger screens;
 *  on phones a swipeable slider with the next card peeking in, plus arrows and dots (like the home page). */
export default function StoryStats({ items }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);
  const many = items.length > 1;
  const dense = items.length > 3; // 4-5 entries: a smaller card so they still fit one row

  const offsetOf = (i) => track.current.children[i].offsetLeft - track.current.children[0].offsetLeft;
  const go = (i) => track.current.scrollTo({ left: offsetOf((i + items.length) % items.length) });
  const onScroll = () => many && setCurrent(Math.round(track.current.scrollLeft / offsetOf(1)));

  return (
    <div>
      <ul
        ref={track}
        onScroll={onScroll}
        style={{ "--cols": items.length }}
        className="grid grid-cols-[repeat(var(--cols),minmax(0,1fr))] overflow-hidden rounded-24 border border-primary-green max-mob:-mx-[var(--gutter)] max-mob:flex max-mob:snap-x max-mob:snap-mandatory max-mob:scroll-px-[var(--gutter)] max-mob:gap-[16px] max-mob:overflow-x-auto max-mob:rounded-none max-mob:border-0 max-mob:px-[var(--gutter)] max-mob:[scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {items.map((s) => (
          <WaveCard
            as="li"
            key={s.key}
            className={`relative flex min-w-0 flex-col justify-start gap-[calc(88*var(--u))] not-first:border-l not-first:border-primary-green max-tab:min-h-[220px] max-tab:p-[22px] max-mob:min-h-0 max-mob:p-[22px] ${dense ? "min-h-[calc(240*var(--u))] p-[calc(22*var(--u))]" : "min-h-338 p-40"} max-mob:shrink-0 max-mob:snap-start max-mob:snap-always max-mob:gap-[28px] max-mob:rounded-[20px] max-mob:border max-mob:border-primary-green max-mob:not-first:border-l max-mob:last:snap-end ${many ? "max-mob:w-[70vw]" : "max-mob:w-full"}`}
          >
            <p className={`font-display ${dense ? "text-[max(28px,calc(40*var(--u)))]" : "text-[max(36px,calc(64*var(--u)))]"} font-bold leading-[1.1] max-mob:text-[54px] max-mob:leading-none`}>
              <CountUp value={s.value} />
            </p>
            <div className="grid gap-16 leading-[1.4] max-mob:gap-[8px]">
              <h3 className={`font-sans ${dense ? "text-[max(13px,calc(15*var(--u)))]" : "text-[max(14px,calc(18*var(--u)))]"} font-bold tracking-[-0.5px] max-mob:text-[16px]`}>{s.title}</h3>
              {s.text && <p className={`${dense ? "text-[max(12px,calc(14*var(--u)))]" : "text-[max(13px,calc(16*var(--u)))]"} text-primary-green/80 max-mob:text-[15px]`}>{s.text}</p>}
            </div>
          </WaveCard>
        ))}
      </ul>

      {many && (
        <div className="mt-[24px] hidden items-center justify-center gap-[22px] max-mob:flex">
          <CarouselArrow direction="previous" subject="impact number" className={arrow} onClick={() => go(current - 1)} />
          <div aria-hidden="true" className="flex items-center gap-[5px]">
            {items.map((s, i) => (
              <span key={s.key} className={`h-[5px] rounded-full transition-all duration-300 ${i === current ? "w-[11px] bg-primary-green" : "w-[5px] bg-primary-green/50"}`} />
            ))}
          </div>
          <CarouselArrow direction="next" subject="impact number" className={arrow} onClick={() => go(current + 1)} />
        </div>
      )}
    </div>
  );
}
