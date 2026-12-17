"use client";

import Image from "@/components/ui/ImageSpinner";
import { useEffect, useRef } from "react";

const SPEED = 24; // px per second at normal speed (constant however many logos there are)
const HOVER_SPEED = 0.12; // fraction of normal speed while hovered
const EASE = 3; // higher = quicker ease between speeds (time constant ≈ 1/EASE seconds)

function Copy({ logos, hidden }) {
  return (
    <div className="flex shrink-0 gap-8 pr-8" aria-hidden={hidden || undefined}>
      {logos.map((d, i) => (
        <div key={`${d.id}-${i}`} className="grid h-198 w-234 shrink-0 place-items-center rounded-12 bg-white max-mob:h-[106px] max-mob:w-[134px]">
          <Image spinner={false} src={d.logo} alt={hidden ? "" : d.name} width={354} height={354} sizes="160px" className="h-auto w-150 max-mob:w-[90px]" />
        </div>
      ))}
    </div>
  );
}

/**
 * Two seamless logo rows: top moves left -> right, bottom right -> left.
 * Hovering eases both down to a crawl; leaving eases back up. One rAF loop, wrapped by exactly one logo-set
 * width, so there is never a visible jump. Pauses off-screen and honours prefers-reduced-motion.
 */
export default function DonorMarquee({ rowOne, rowTwo }) {
  const wrapper = useRef(null);
  const top = useRef(null);
  const bottom = useRef(null);
  const target = useRef(1);

  useEffect(() => {
    const rows = [
      { el: top.current, dir: 1, phase: 0.6 },
      { el: bottom.current, dir: -1, phase: 0.3 },
    ];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let speed = 1;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const width = (r) => r.el.firstElementChild.getBoundingClientRect().width;
    rows.forEach((r) => {
      r.w = width(r);
      r.x = -r.phase * r.w;
      r.el.style.transform = `translate3d(${r.x}px,0,0)`;
    });

    const ro = new ResizeObserver(() => rows.forEach((r) => (r.w = width(r))));
    ro.observe(top.current);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(wrapper.current);

    function tick(now) {
      if (!visible) return;
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      speed += (target.current - speed) * (1 - Math.exp(-EASE * dt)); // gradual slow-down / resume
      for (const r of rows) {
        r.x += r.dir * speed * SPEED * dt;
        if (r.dir > 0 && r.x >= 0) r.x -= r.w;
        if (r.dir < 0 && r.x <= -r.w) r.x += r.w;
        r.el.style.transform = `translate3d(${r.x}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    }
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const slow = () => (target.current = HOVER_SPEED);
  const resume = () => (target.current = 1);

  return (
    <div
      ref={wrapper}
      aria-label="Donor logos"
      onPointerEnter={slow}
      onPointerLeave={resume}
      onFocus={slow}
      onBlur={resume}
      className="mx-auto mt-62 grid max-w-[1920px] gap-8 overflow-hidden max-mob:mt-32"
    >
      {[
        [top, rowOne],
        [bottom, rowTwo],
      ].map(([ref, logos], i) => (
        <div key={i} ref={ref} className="flex w-max will-change-transform">
          <Copy logos={logos} />
          <Copy logos={logos} hidden />
          <Copy logos={logos} hidden />
        </div>
      ))}
    </div>
  );
}
