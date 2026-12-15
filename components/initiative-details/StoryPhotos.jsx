"use client";

import Image from "next/image";
import LoadingImage from "@/components/ui/ImageSpinner";
import { useLenis } from "lenis/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const dialogBtn = "min-h-44 rounded-8 bg-lime px-14 py-8 font-display font-medium text-primary-green disabled:opacity-40";

const Ctx = createContext(() => {});

/**
 * Holds every photo on the details page and the pop-up viewer for browsing them (previous / next, arrow keys).
 * A photo opens the viewer at itself via `useStoryPhotos()(index)`. Photos only: videos play in the Visual story's own player.
 */
export default function StoryPhotos({ photos, title, children }) {
  const [start, setStart] = useState(null); // index while open
  const open = useCallback((index) => photos.length && setStart(index), [photos.length]);
  return (
    <Ctx.Provider value={open}>
      {children}
      {start !== null && <Viewer photos={photos} title={title} start={start} onClose={() => setStart(null)} />}
    </Ctx.Provider>
  );
}

export const useStoryPhotos = () => useContext(Ctx);

/** A framed photo that opens the viewer. `ratio` = CSS aspect-ratio of the frame. */
export function StoryPhoto({ photo, ratio, sizes, className = "" }) {
  const open = useStoryPhotos();
  return (
    <button
      type="button"
      onClick={() => open(photo.index)}
      aria-label={`View photo: ${photo.alt}`}
      style={{ aspectRatio: ratio }}
      className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-24 bg-primary-green/10 focus-visible:outline-primary-green max-mob:rounded-[16px] ${className}`}
    >
      <Image
        src={photo.src}
        alt=""
        fill
        sizes={sizes}
        draggable={false}
        style={{ objectPosition: photo.position }}
        className="pointer-events-none object-cover transition-[scale] duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
      />
    </button>
  );
}

function Viewer({ photos, title, start, onClose }) {
  const ref = useRef(null);
  const lenis = useLenis();
  const [index, setIndex] = useState(start);
  const photo = photos[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal(); // traps focus, closes on Esc
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  const go = (step) => setIndex((i) => (i + step + photos.length) % photos.length);

  return (
    <dialog
      ref={ref}
      aria-labelledby="story-viewer-title"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          go(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className="m-auto max-h-[92dvh] w-[min(92%,720px)] rounded-[20px] bg-primary-white p-0 text-primary-green backdrop:bg-[#011811c7]"
    >
      <div className="grid gap-16 p-[clamp(16px,3vw,28px)]">
        <div className="flex items-center justify-between gap-12">
          <h2 id="story-viewer-title" className="text-[clamp(24px,4vw,36px)] leading-[1.1]">{title}</h2>
          <form method="dialog">
            <button type="submit" className={dialogBtn}>Close</button>
          </form>
        </div>
        {/* Fixed frame: every photo gets the same popup height; the photo is fitted inside it */}
        <div className="relative h-[min(64dvh,520px)] w-full overflow-hidden rounded-12 bg-primary-green">
          <LoadingImage key={photo.key} src={photo.src} alt={photo.alt} fill sizes="720px" quality={90} className="object-contain" />
        </div>
        <div className="flex items-center justify-between gap-12">
          <button type="button" className={dialogBtn} onClick={() => go(-1)} disabled={photos.length < 2}>Previous</button>
          <span aria-live="polite">{index + 1} / {photos.length}</span>
          <button type="button" className={dialogBtn} onClick={() => go(1)} disabled={photos.length < 2}>Next</button>
        </div>
      </div>
    </dialog>
  );
}
