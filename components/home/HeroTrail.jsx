"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef } from "react";

// --- tuning -----------------------------------------------------------------------------------------------
const POOL = 12; // DOM slots (live + fading)
const MAX_LIVE = 6; // when exceeded, the oldest stamp starts fading out early
const LIFETIME = 1000; // ms from appearing to gone, fade-out included; counted per stamp, moving or not
const IN_MS = 380;
const OUT_MS = 320;
const SPAWN_DIST = 130; // px of cursor travel (at 1920 wide) between new stamps
const BLUR = "10px";
const HIDDEN = { opacity: 0, filter: `blur(${BLUR})` };
const EASE_IN = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_OUT = "cubic-bezier(0.4, 0, 0.6, 1)";
// -----------------------------------------------------------------------------------------------------------

/**
 * Cursor "stamp" effect for the hero. Wherever the pointer travels, a photo appears at that spot
 * (blur -> sharp, fade in, scale up), stays put, then fades out (sharp -> blur, fade out, scale down).
 * Photos shuffle (no repeats until the whole set has been shown). Mouse/pen only.
 */
export default function HeroTrail({ images }) {
  const layer = useRef(null);
  const slots = useRef([]);

  // Optimised URLs from next/image so stamps are served resized + as AVIF/WebP.
  const sources = images.map((src) => {
    const { props } = getImageProps({ src, alt: "", width: 600, height: 400, sizes: "300px" });
    return { src: props.src, srcSet: props.srcSet, sizes: "300px" };
  });

  useEffect(() => {
    const host = layer.current.parentElement;
    const pool = slots.current.map((el) => ({ el, img: el.firstElementChild, busy: false, timer: 0, anim: null }));
    const live = [];
    let bag = [];
    let lastIdx = -1;
    let lastSpawn = null;

    // warm the cache so the first stamps don't pop in late (not on phones, which never show them)
    const phone = window.matchMedia("(max-width: 679.98px)").matches;
    (phone ? [] : sources).forEach((s) => {
      const i = new Image();
      i.sizes = s.sizes;
      i.srcset = s.srcSet;
      i.src = s.src;
    });

    function nextImage() {
      if (!bag.length) {
        bag = sources.map((_, i) => i).sort(() => Math.random() - 0.5);
        if (bag[0] === lastIdx && bag.length > 1) bag.push(bag.shift()); // never the same photo twice in a row
      }
      lastIdx = bag.shift();
      return sources[lastIdx];
    }

    function fadeOut(slot) {
      if (!slot.busy || slot.leaving) return;
      slot.leaving = true;
      clearTimeout(slot.timer);
      const i = live.indexOf(slot);
      if (i >= 0) live.splice(i, 1);
      slot.anim?.commitStyles();
      slot.anim?.cancel();
      const out = slot.el.animate([{ ...HIDDEN, transform: `translate(0,0) rotate(${slot.rot}deg) scale(0.8)` }], {
        duration: OUT_MS,
        easing: EASE_OUT,
        fill: "forwards",
      });
      slot.anim = out;
      out.onfinish = () => {
        out.cancel();
        slot.el.style.display = "none";
        slot.busy = false;
        slot.leaving = false;
      };
    }

    function spawn(x, y) {
      const slot = pool.find((s) => !s.busy);
      if (!slot) return;
      if (live.length >= MAX_LIVE) fadeOut(live[0]);

      const s = nextImage();
      slot.rot = Math.round((Math.random() * 12 - 6) * 10) / 10;
      slot.busy = true;
      slot.leaving = false;
      slot.img.sizes = s.sizes;
      slot.img.srcset = s.srcSet;
      slot.img.src = s.src;
      const w = slot.el.offsetWidth || 280;
      const h = slot.el.offsetHeight || 190;
      Object.assign(slot.el.style, { display: "block", left: `${x - w / 2}px`, top: `${y - h / 2}px`, opacity: "", filter: "", transform: "" });

      slot.anim?.cancel();
      slot.anim = slot.el.animate(
        [
          { ...HIDDEN, transform: `rotate(${slot.rot}deg) scale(0.6)` },
          { opacity: 1, filter: "blur(0px)", transform: `rotate(${slot.rot}deg) scale(1)` },
        ],
        { duration: IN_MS, easing: EASE_IN, fill: "forwards" },
      );
      live.push(slot);
      slot.timer = setTimeout(() => fadeOut(slot), LIFETIME - OUT_MS);
    }

    function onMove(e) {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      const dist = Math.max(70, SPAWN_DIST * Math.min(1, window.innerWidth / 1920));
      // Read every sub-movement the browser coalesced into this event so fast strokes are captured precisely.
      const points = e.getCoalescedEvents?.() ?? [];
      for (const p of points.length ? points : [e]) {
        const x = p.clientX - r.left;
        const y = p.clientY - r.top;
        if (!lastSpawn || Math.hypot(x - lastSpawn.x, y - lastSpawn.y) >= dist) {
          lastSpawn = { x, y };
          spawn(x, y);
          break;
        }
      }
    }

    host.addEventListener("pointermove", onMove);
    return () => {
      host.removeEventListener("pointermove", onMove);
      pool.forEach((s) => {
        clearTimeout(s.timer);
        s.anim?.cancel();
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden pointer-coarse:hidden motion-reduce:hidden max-mob:hidden">
      {Array.from({ length: POOL }, (_, i) => (
        <div
          key={i}
          ref={(el) => (slots.current[i] = el)}
          style={{ display: "none" }}
          className="absolute h-190 w-280 overflow-hidden rounded-[6%/9%] bg-primary-white shadow-[0_10px_40px_rgba(0,0,0,0.25)] will-change-[transform,opacity,filter]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" draggable={false} className="h-full w-full object-cover" />
        </div>
      ))}
    </div>
  );
}
