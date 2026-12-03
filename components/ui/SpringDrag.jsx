"use client";

import { useEffect, useRef } from "react";

// --- tuning -----------------------------------------------------------------------------------------------
const REACH = 700; // furthest the card can be pulled from home, in Figma px (it resists more the further you go)
const STIFFNESS = 120; // pull of the "string": higher = snaps back faster
const DAMPING = 12; // lower = more bounce before settling
const MAX_FLING = 3000; // px/s cap on the momentum carried over from the drag
const TILT = 0.02; // degrees of swing per px of sideways pull
// -----------------------------------------------------------------------------------------------------------

const PHONE = "(max-width: 679.98px)"; // no dragging here: the content just sits in place

/**
 * Drag the content around (its stacking order never changes); on release it springs back to where it started, keeping the momentum of the throw.
 * The position is written straight to the DOM (no React re-renders) so it stays at display frame rate.
 * Touch: sideways drags move the card, vertical swipes still scroll the page. Off on phones.
 */
export default function SpringDrag({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    let drag = null;
    let raf = 0;

    const reach = () => REACH * Math.min(1, Math.max(0.5, window.innerWidth / 1920));
    const render = () => (el.style.transform = `translate3d(${pos.x}px,${pos.y}px,0) rotate(${pos.x * TILT}deg)`);

    // Elastic limit: follows the pointer 1:1 at first, then stretches less and less, never beyond `reach`.
    const stretch = (x, y) => {
      const d = Math.hypot(x, y);
      if (!d) return { x: 0, y: 0 };
      const k = (reach() * Math.tanh(d / reach())) / d;
      return { x: x * k, y: y * k };
    };

    function settle() {
      cancelAnimationFrame(raf);
      let last = performance.now();
      const damping = reduce ? 2 * Math.sqrt(STIFFNESS) : DAMPING; // reduced motion: glide home without bouncing
      const tick = (now) => {
        let dt = Math.min(now - last, 50) / 1000;
        last = now;
        for (; dt > 0; dt -= 1 / 240) {
          const h = Math.min(dt, 1 / 240); // small fixed steps keep the spring stable on slow frames
          for (const a of ["x", "y"]) {
            vel[a] += (-STIFFNESS * pos[a] - damping * vel[a]) * h;
            pos[a] += vel[a] * h;
          }
        }
        if (Math.hypot(pos.x, pos.y) < 0.3 && Math.hypot(vel.x, vel.y) < 5) {
          pos.x = pos.y = vel.x = vel.y = 0;
          el.style.transform = "";
          return;
        }
        render();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    function down(e) {
      if (e.button !== 0 || drag || window.matchMedia(PHONE).matches) return;
      cancelAnimationFrame(raf); // catch the card mid-flight
      el.setPointerCapture(e.pointerId);
      // invert the elastic curve so a caught card doesn't jump
      const d = Math.hypot(pos.x, pos.y);
      const k = d ? (reach() * Math.atanh(Math.min(d / reach(), 0.99))) / d : 0;
      drag = { id: e.pointerId, x: e.clientX - pos.x * k, y: e.clientY - pos.y * k, trail: [] };
      vel.x = vel.y = 0;
      el.style.cursor = "grabbing";
    }

    function move(e) {
      if (e.pointerId !== drag?.id) return;
      Object.assign(pos, stretch(e.clientX - drag.x, e.clientY - drag.y));
      drag.trail.push({ t: e.timeStamp, x: pos.x, y: pos.y });
      while (e.timeStamp - drag.trail[0].t > 100) drag.trail.shift(); // momentum = last 100ms of movement
      render();
    }

    function up(e) {
      if (e.pointerId !== drag?.id) return;
      const first = drag.trail[0];
      const lastPoint = drag.trail.at(-1);
      // no momentum if the pointer was held still before letting go
      if (first && lastPoint.t > first.t && e.timeStamp - lastPoint.t < 80) {
        const secs = (lastPoint.t - first.t) / 1000;
        vel.x = (lastPoint.x - first.x) / secs;
        vel.y = (lastPoint.y - first.y) / secs;
        const speed = Math.hypot(vel.x, vel.y);
        if (speed > MAX_FLING) {
          vel.x *= MAX_FLING / speed;
          vel.y *= MAX_FLING / speed;
        }
      }
      drag = null;
      el.style.cursor = "";
      settle();
    }

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={ref} className={`relative cursor-grab touch-pan-y select-none will-change-transform max-mob:cursor-auto max-mob:touch-auto max-mob:select-auto max-mob:transform-none! ${className}`}>
      {children}
    </div>
  );
}
