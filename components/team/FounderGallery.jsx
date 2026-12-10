"use client";

import LoadingImage from "@/components/ui/ImageSpinner";
import { useRef, useState } from "react";
import Crop from "@/components/ui/Crop";

const FRAMES = { wide: [760, 560], small: [368, 320] };
const dialogBtn = "min-h-44 rounded-8 bg-lime px-14 py-8 font-display font-medium text-primary-green";

/** Three photos (one wide, two small) that open in a lightbox (<dialog>): Esc closes, arrow keys move between photos. */
export default function FounderGallery({ name, photos }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  const open = (i) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (d) => setIndex((i) => (i + d + photos.length) % photos.length);

  return (
    <>
      <div className="grid grid-cols-2 gap-[max(8px,calc(24*var(--u)))]  ">
        {photos.map((p, i) => {
          const frame = i === 0 ? FRAMES.wide : FRAMES.small;
          return (
            <button
              key={p.src}
              type="button"
              aria-label={`Enlarge photo: ${p.alt}`}
              aria-haspopup="dialog"
              onClick={() => open(i)}
              className={`group relative cursor-zoom-in overflow-hidden rounded-[max(12px,calc(24*var(--u)))] bg-[#1a4a30] ${i === 0 ? "col-span-full aspect-[760/560]" : "aspect-[368/320]"}`}
            >
              <Crop
                src={p.src}
                frame={frame}
                box={p.crop}
                quality={90}
                sizes={i === 0 ? "(max-width: 1000px) 100vw, 980px" : "(max-width: 1000px) 50vw, 400px"}
                loading="lazy"
                className="transition-transform duration-300 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
              />
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={`${name}-lightbox`}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }}
        className="m-auto max-h-[92dvh] w-[min(92%,720px)] rounded-[20px] bg-primary-white p-0 text-primary-green backdrop:bg-[#011811c7]"
      >
        <div className="grid gap-16 p-[clamp(16px,3vw,28px)]">
          <div className="flex items-center justify-between gap-12">
            <h2 id={`${name}-lightbox`} className="text-[clamp(24px,4vw,36px)] leading-[1.1]">{name}</h2>
            <form method="dialog">
              <button type="submit" className={dialogBtn}>Close</button>
            </form>
          </div>
          {/* Fixed frame: every photo gets the same popup height; the photo is fitted inside it */}
          <div className="relative h-[min(64dvh,520px)] w-full overflow-hidden rounded-12 bg-primary-green">
            <LoadingImage key={photo.src} src={photo.src} alt={photo.alt} fill sizes="720px" quality={90} className="object-contain" />
          </div>
          <div className="flex items-center justify-between gap-12">
            <button type="button" className={dialogBtn} onClick={() => step(-1)}>Previous</button>
            <span aria-live="polite">{index + 1} / {photos.length}</span>
            <button type="button" className={dialogBtn} onClick={() => step(1)}>Next</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
