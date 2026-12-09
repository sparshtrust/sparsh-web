"use client";

import { useRef } from "react";

// Where the last wave started (shared by every card on the page), so the next card hovered never starts from the same place.
let last = null;

/** A random point on the card's edge (as % of its size) that is well away from the previous one. The waves are centred
 *  on the edge itself, so the smallest ring is half outside the card and the waves look like they come in from the edge. */
function pickOrigin() {
  let p;
  for (let i = 0; i < 12; i++) {
    const side = Math.floor(Math.random() * 4); // top, right, bottom, left
    const along = Math.round(Math.random() * 100);
    p = side === 0 ? { x: along, y: 0 } : side === 1 ? { x: 100, y: along } : side === 2 ? { x: along, y: 100 } : { x: 0, y: along };
    if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 45) break;
  }
  last = p;
  return p;
}

/** A stat card with the hover effect: deep green background, cream text, and the Donation ripple flowing out from a random point.
 *  The look lives in globals.css (.wave-card). `as` is the element to render (div, li ...). */
export default function WaveCard({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const start = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const p = pickOrigin();
    ref.current.style.setProperty("--ripple-x", `${p.x}%`);
    ref.current.style.setProperty("--ripple-y", `${p.y}%`);
  };
  return (
    <Tag ref={ref} onPointerEnter={start} className={`wave-card ${className}`} {...rest}>
      <span aria-hidden="true" className="wave-card__waves ripple" />
      <span aria-hidden="true" className="wave-card__glow" />
      {children}
    </Tag>
  );
}
