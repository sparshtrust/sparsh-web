"use client";

import { useRef } from "react";

// Where the last wave started (shared by every card on the page), so the next card hovered never starts from the same place.
let last = null;

const CORNERS = [
  { x: 0, y: 0 },
  { x: 100, y: 0 },
  { x: 100, y: 100 },
  { x: 0, y: 100 },
];

/** One of the card's four corners, never the one used last (shared by every card), so the next card hovered starts from a different corner.
 *  The waves are centred on the corner itself, so they look like they come in from it. */
function pickOrigin() {
  const choices = CORNERS.filter((c) => c !== last);
  last = choices[Math.floor(Math.random() * choices.length)];
  return last;
}

/** A stat card with the hover effect: deep green background, cream text, and the Donation ripple flowing out from a random corner.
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
