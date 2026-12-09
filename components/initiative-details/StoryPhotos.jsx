"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import CarouselArrow from "@/components/ui/CarouselArrow";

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
      aria-label={`${title} photos`}
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          go(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className="m-auto w-[min(92vw,150vh)] max-w-none overflow-visible bg-transparent p-0 text-primary-white backdrop:bg-black/85"
    >
      <button
        type="button"
        onClick={() => ref.current.close()}
        aria-label="Close photos"
        className="absolute -top-[25px] -right-[min(25px,3.5vw)] z-10 grid h-44 w-44 place-items-center rounded-full bg-lime text-[24px] leading-none text-primary-green shadow-[0_2px_8px_rgb(0_0_0/0.35)] max-mob:h-[40px] max-mob:w-[40px]"
      >
        &times;
      </button>

      <figure>
        <div className="relative aspect-[3/2] max-h-[74svh] w-full overflow-hidden rounded-[16px] bg-black">
          <Image
            key={photo.key}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="92vw"
            className="animate-[viewer-in_400ms_ease-out] object-contain motion-reduce:animate-none"
          />
        </div>
        <figcaption aria-live="polite" className="mt-16 flex flex-wrap items-center justify-between gap-16 text-[15px]">
          <span className="text-primary-white/80">
            {index + 1} / {photos.length}
            {photo.alt && photo.alt !== title ? ` · ${photo.alt}` : ""}
          </span>
          {photos.length > 1 && (
            <span className="flex items-center gap-12">
              <CarouselArrow direction="previous" subject="photo" onClick={() => go(-1)} />
              <CarouselArrow direction="next" subject="photo" onClick={() => go(1)} />
            </span>
          )}
        </figcaption>
      </figure>
    </dialog>
  );
}
