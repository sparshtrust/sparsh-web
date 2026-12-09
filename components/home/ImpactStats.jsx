"use client";

import { useRef, useState } from "react";
import CarouselArrow from "@/components/ui/CarouselArrow";
import CountUp from "@/components/ui/CountUp";
import WaveCard from "@/components/ui/WaveCard";

// Phone slider arrows: outlined circles instead of the filled lime ones
const arrow = "border-[1.5px] border-primary-green bg-transparent! shadow-none!";

/** Impact numbers: one bordered row of four on larger screens.
 *  On phones, a swipeable slider: one card in focus per slide, with the next one peeking in. */
export default function ImpactStats({ stats }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);

  const offsetOf = (i) => track.current.children[i].offsetLeft - track.current.children[0].offsetLeft;
  const go = (i) => track.current.scrollTo({ left: offsetOf((i + stats.length) % stats.length) });
  // Follows swipes as well as arrow taps
  const onScroll = () => setCurrent(Math.round(track.current.scrollLeft / offsetOf(1)));

  return (
    <div className="container-site mt-72 max-mob:mt-32">
      <dl
        ref={track}
        onScroll={onScroll}
        // Phones: the track runs to both screen edges, and cards snap to the page gutter
        className="grid grid-cols-4 [--stat-top:calc(250*var(--u))] max-tab:[--stat-top:112px] mob:grid-rows-[minmax(var(--stat-top),1fr)_auto] overflow-hidden rounded-24 border-[1.5px] border-primary-green max-mob:-mx-[var(--gutter)] max-mob:flex max-mob:snap-x max-mob:snap-mandatory max-mob:scroll-px-[var(--gutter)] max-mob:gap-[20px] max-mob:overflow-x-auto max-mob:rounded-none max-mob:border-0 max-mob:px-[var(--gutter)] max-mob:[scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {stats.map((s) => (
          <WaveCard
            key={s.title}
            className="relative p-42 mob:row-span-2 mob:grid mob:grid-rows-subgrid mob:gap-y-16 max-mob:flex max-mob:flex-col mob:not-first:border-l mob:not-first:border-primary-green max-tab:p-22 max-mob:min-h-0 max-mob:w-[70vw] max-mob:shrink-0 max-mob:snap-start max-mob:snap-always max-mob:justify-start max-mob:gap-[28px] max-mob:rounded-[20px] max-mob:border max-mob:border-primary-green max-mob:px-[22px] max-mob:pt-[22px] max-mob:pb-[26px] max-mob:last:snap-end"
          >
            <dt className="mob:self-end">
              <span className="absolute top-42 left-42 font-display text-[calc(64*var(--u))] font-semibold leading-[1.1] max-tab:top-24 max-tab:left-22 max-mob:static max-mob:mb-[8px] max-mob:block max-mob:text-[54px] max-mob:font-bold max-mob:leading-none">
                <CountUp value={s.value} />
              </span>
              <span className="block text-[max(14px,calc(18*var(--u)))] font-bold leading-[1.4] tracking-[-0.5px] max-mob:text-[16px] max-mob:capitalize">{s.title}</span>
            </dt>
            <dd className="text-primary-green/80">{s.text}</dd>
          </WaveCard>
        ))}
      </dl>

      <div className="mt-[24px] hidden items-center justify-center gap-[22px] max-mob:flex">
        <CarouselArrow direction="previous" subject="impact number" className={arrow} onClick={() => go(current - 1)} />
        <div aria-hidden="true" className="flex items-center gap-[5px]">
          {stats.map((s, i) => (
            <span
              key={s.title}
              className={`h-[5px] rounded-full transition-all duration-300 ${i === current ? "w-[11px] bg-primary-green" : "w-[5px] bg-primary-green/50"}`}
            />
          ))}
        </div>
        <CarouselArrow direction="next" subject="impact number" className={arrow} onClick={() => go(current + 1)} />
      </div>
    </div>
  );
}
