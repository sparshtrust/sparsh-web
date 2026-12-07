"use client";

import { useEffect, useState } from "react";

// Green sections use the same noise texture as the home hero (/backgrounds/hero.svg, 1920 wide), repeated down the section.
// Mounted after first paint / idle time, so it never delays the initial load. Place inside a `relative isolate` parent.
const NOISE = "url('/backgrounds/hero.svg')";

// Previous light/dark grain (soft-light blend): kept for the lime panel, where black noise would look dirty.
const SOFT_NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='1.8 0 0 0 -.4 1.8 0 0 0 -.4 1.8 0 0 0 -.4 0 0 0 0 1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

/** variant "mono" (default, for green sections) | "soft" (for the lime panel) */
export default function NoiseBackground({ className = "", variant = "mono", opacity }) {
  const soft = variant === "soft";
  const level = opacity ?? (soft ? 0.2 : 1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const show = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(show, { timeout: 1500 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(show, 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700 ${soft ? "mix-blend-soft-light" : ""} ${className}`}
      style={{ backgroundImage: soft ? SOFT_NOISE : NOISE, backgroundSize: soft ? "220px 220px" : "min(100%, 1920px) auto", backgroundPosition: soft ? undefined : "top center", backgroundRepeat: soft ? undefined : "repeat-y", opacity: ready ? level : 0 }}
    />
  );
}
