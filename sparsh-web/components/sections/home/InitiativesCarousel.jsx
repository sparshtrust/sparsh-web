"use client";

import { useState } from "react";
import CarouselArrow from "@/components/ui/CarouselArrow";
import InitiativeCard from "./InitiativeCard";

const wrap = (v, n) => ((v % n) + n) % n;
// Slots rendered around the centre: 5 visible (+/-2) and one off-screen on each side so cards slide in/out smoothly.
const SLOTS = [-3, -2, -1, 0, 1, 2, 3];

export default function InitiativesCarousel({ items, initialIndex = 2 }) {
  // `pos` is an ever-growing virtual position (never wrapped), so each slide keeps its identity
  // and simply glides; the item shown is items[wrap(virtualIndex)].
  const [pos, setPos] = useState(initialIndex);
  const current = wrap(pos, items.length);
  const change = (step) => setPos((p) => p + step);

  const onKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    change(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <div role="region" aria-label="Featured initiatives" onKeyDown={onKeyDown} className="mt-94 max-tab:mt-62 max-mob:mt-32">
      <div className="relative h-560 [--card-width:calc(544*var(--u))] [--pitch:calc(568*var(--u))] max-mob:h-[calc(var(--card-width)*560/544)] max-mob:[--card-width:min(76vw,372px)] max-mob:[--pitch:calc(var(--card-width)+14px)]">
        {SLOTS.map((offset) => {
          const virtual = pos + offset;
          return (
            <div
              key={virtual}
              className="absolute w-[var(--card-width)] -translate-x-1/2 transition-[left] duration-[600ms] ease-[cubic-bezier(0.25,0.65,0.25,1)]"
              style={{ left: `calc(50% + ${offset} * var(--pitch))` }}
            >
              <InitiativeCard
                item={items[wrap(virtual, items.length)]}
                primary={offset === 0}
                offscreen={Math.abs(offset) === 3}
                onSelect={() => setPos(virtual)}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-64 flex items-center justify-center gap-32 max-mob:mt-42">
        <CarouselArrow direction="previous" subject="initiative" onClick={() => change(-1)} />
        <div aria-hidden="true" className="h-[max(3px,calc(5*var(--u)))] w-160 rounded-[2px] bg-lime-soft/50">
          <span className="block h-full rounded-[inherit] bg-lime-soft transition-[width] duration-[250ms]" style={{ width: `${(100 * (current + 1)) / items.length}%` }} />
        </div>
        <span className="sr-only" aria-live="polite">
          {items[current].title}, {current + 1} of {items.length}
        </span>
        <CarouselArrow direction="next" subject="initiative" onClick={() => change(1)} />
      </div>
    </div>
  );
}