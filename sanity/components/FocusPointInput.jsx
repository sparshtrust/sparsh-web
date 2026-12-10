import { useCallback, useRef } from "react";
import { set, unset, useFormValue } from "sanity";

import { urlFor } from "../lib/image";

const BANNER_RATIO = "16 / 6"; // roughly the shape of the details-page banner

/**
 * "Focus area" picker: click or drag on the photo to mark the part that must stay visible.
 * Stores { x, y } as percentages; the live strip below shows how the wide banner will crop it.
 */
export function FocusPointInput({ value, onChange }) {
  const hero = useFormValue(["heroImage"]);
  const card = useFormValue(["image"]);
  const source = hero?.asset ? hero : card?.asset ? card : null;
  const frame = useRef(null);

  const x = value?.x ?? 50;
  const y = value?.y ?? 50;

  const pick = useCallback(
    (e) => {
      const r = frame.current.getBoundingClientRect();
      const nx = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
      const ny = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100));
      onChange(set({ x: Math.round(nx * 10) / 10, y: Math.round(ny * 10) / 10 }));
    },
    [onChange],
  );

  if (!source) return <p style={{ opacity: 0.7, margin: 0 }}>Upload the top banner image (or the card image) first, then pick its focus area here.</p>;

  const src = urlFor(source).width(900).auto("format").url();

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
      <div
        ref={frame}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          pick(e);
        }}
        onPointerMove={(e) => e.buttons === 1 && pick(e)}
        style={{ position: "relative", cursor: "crosshair", touchAction: "none", userSelect: "none", lineHeight: 0 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" draggable={false} style={{ width: "100%", display: "block", borderRadius: 4 }} />
        <span
          style={{
            position: "absolute",
            left: `${x}%`,
            top: `${y}%`,
            width: 36,
            height: 36,
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            border: "3px solid #fff",
            boxShadow: "0 0 0 2px rgba(0,0,0,.55), 0 0 0 9999px rgba(0,0,0,.28)",
            pointerEvents: "none",
          }}
        />
      </div>

      <div>
        <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>Banner preview (how the wide banner crops it)</div>
        <div style={{ aspectRatio: BANNER_RATIO, overflow: "hidden", borderRadius: 4, background: `url(${src}) ${x}% ${y}% / cover` }} />
      </div>

      {value && (
        <button type="button" onClick={() => onChange(unset())} style={{ justifySelf: "start", cursor: "pointer" }}>
          Reset to center
        </button>
      )}
    </div>
  );
}
