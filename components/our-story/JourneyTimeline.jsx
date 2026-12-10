"use client";

import Image from "@/components/ui/ImageSpinner";
import { useState } from "react";

/** Year + card rows joined by a vertical line with a ring at the middle of each gap.
 *  Hover or tap a row to make it active. The photo is sticky beside the list on desktop, below it on tablets/phones. */
export default function JourneyTimeline({ milestones, image }) {
  const [active, setActive] = useState(0);

  return (
    <div className="container-site mt-80 grid grid-cols-[1fr_calc(590*var(--u))] items-start gap-x-[calc(120*var(--u))] max-tab:mt-48 max-tab:grid-cols-1 max-tab:gap-y-40">
      {/* --gap = space between two cards; the connector line fills it */}
      <ol className="grid grid-cols-[max-content_1fr] gap-x-[calc(110*var(--u))] gap-y-[var(--gap)] [--gap:calc(64*var(--u))] max-tab:gap-x-32 max-mob:flex max-mob:flex-col max-mob:gap-0">
        {milestones.map((m, i) => {
          const on = i === active;
          const last = i === milestones.length - 1;
          return (
            <li key={m.year} className="relative col-span-2 grid grid-cols-subgrid max-mob:block max-mob:pl-32 max-mob:not-last:pb-[25px] ">
              {/* Phones: ring on the left, with a line running down to the next one */}
              <span aria-hidden="true" className="mob:hidden absolute top-[6px] left-0 grid size-[16px] place-items-center rounded-full bg-lime-soft">
                <span className="size-[8px] rounded-full bg-primary-green" />
              </span>
              {!last && <span aria-hidden="true" className="mob:hidden absolute top-[22px] -bottom-[6px] left-[7px] w-[2px] bg-[#CEF17B30]" />}
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-expanded={on}
                className="col-span-2 grid w-full cursor-default grid-cols-subgrid items-center text-left max-mob:flex max-mob:flex-col max-mob:items-stretch max-mob:gap-[16px]"
              >
                <span className="font-display text-[32px] md:text-[max(28px,calc(64*var(--u)))] font-bold leading-none text-lime">{m.year}</span>
                <span className="relative block max-w-[640px]">
                  <span
                    className={`flex flex-col rounded-[16px] border p-24 transition-[background-color,border-color] duration-300 max-mob:p-[24px] ${on ? "border-lime bg-lime/10" : "border-lime-soft/15 bg-white/[0.03]"}`}
                  >
                    <span className={`font-display text-[max(16px,calc(22*var(--u)))] max-mob:text-[22px] font-semibold leading-[1.1] ${on ? "text-lime" : "text-primary-white"}`}>{m.title}</span>
                    <span className={`grid transition-[grid-template-rows] duration-300 ${on ? "max-mob:grid-rows-[1fr]" : "max-mob:grid-rows-[0fr]"}`}>
                      <span className="overflow-hidden">
                        <span className="block pt-12 font-sans font-normal text-primary-white/80">{m.text}</span>
                      </span>
                    </span>
                  </span>
                  {!last && (
                    <span aria-hidden="true" className="absolute top-full left-1/2 max-mob:hidden h-[var(--gap)] -translate-x-1/2">
                      <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#CEF17B30]" />
                      {/* Ring on the bottom edge of the card: 18px outer, 8px inner */}
                      <span className="absolute top-0 left-1/2 grid size-[18px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime-soft">
                        <span className="size-[8px] rounded-full bg-primary-green" />
                      </span>
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <figure className="sticky top-[calc(120*var(--u))] overflow-hidden rounded-[calc(21*var(--u))] bg-white max-[990px]:hidden max-tab:relative max-tab:max-w-[590px]">
        <Image src={image.src} alt={image.alt} width={901} height={605} sizes="(max-width: 1000px) 100vw, 590px" className="aspect-[590/376] w-full object-cover" />
      </figure>
    </div>
  );
}
