"use client";

import { useEffect, useRef } from "react";

const DURATION = 2800; // ms from 0 to the final number

// Splits a stat like "15+", "₹2.5 Cr" or "1,200" into prefix, number and suffix.
function parse(value) {
  const m = String(value).match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const [, prefix, num, suffix] = m;
  return {
    prefix,
    suffix,
    target: parseFloat(num.replace(/,/g, "")),
    decimals: num.split(".")[1]?.length ?? 0,
    commas: num.includes(","),
  };
}

function format(p, n) {
  const fixed = n.toFixed(p.decimals);
  const num = p.commas
    ? Number(fixed).toLocaleString("en-IN", { minimumFractionDigits: p.decimals, maximumFractionDigits: p.decimals })
    : fixed;
  return `${p.prefix}${num}${p.suffix}`;
}

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/**
 * Counts a stat up from 0 to its value the first time it scrolls into view.
 * Values without a number are shown as-is. Users who prefer reduced motion get the final value straight away.
 * Screen readers always get the final value; the real value also reserves the width, so nothing shifts while counting.
 * The count is written straight to the DOM (no React re-render per frame).
 */
export default function CountUp({ value, duration = DURATION }) {
  const parsed = parse(value);
  const ref = useRef(null);

  useEffect(() => {
    const p = parse(value);
    const el = ref.current;
    if (!p || !el) return;
    const show = (n) => (el.textContent = format(p, n));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      show(p.target);
      return;
    }

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          show(p.target * easeOut(t));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  if (!parsed) return value;

  return (
    <span className="inline-grid">
      <span className="sr-only">{value}</span>
      {/* Invisible final value keeps the width steady while the visible one counts */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span ref={ref} aria-hidden="true" className="col-start-1 row-start-1">
        {format(parsed, 0)}
      </span>
    </span>
  );
}
