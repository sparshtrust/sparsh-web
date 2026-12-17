"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import { ImageFallback } from "@/components/ui/ImageSpinner";

/** Pop-up video player. The video is only requested once this opens; closing it stops the download.
 *  Until a video is uploaded it shows the cover image with a short note. */
export default function VideoPlayer({ title, video, poster, onClose }) {
  const ref = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal(); // traps focus, closes on Esc
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()} // click on the dimmed backdrop
      className="m-auto w-[min(92vw,150vh)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85"
    >
      <button
        type="button"
        onClick={() => ref.current.close()}
        aria-label="Close video"
        className="absolute -top-[25px] -right-[min(25px,3.5vw)] z-10 grid h-44 w-44 place-items-center rounded-full bg-lime text-[24px] leading-none text-primary-green shadow-[0_2px_8px_rgb(0_0_0/0.35)] max-mob:h-[40px] max-mob:w-[40px]"
      >
        &times;
      </button>
      {video ? (
        <video
          src={video}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="auto"
          className="block aspect-video max-h-[80svh] w-full rounded-16 bg-black object-contain"
        />
      ) : (
        <div className="relative grid aspect-video max-h-[80svh] w-full place-items-center overflow-hidden rounded-16 bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {poster ? <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" /> : <ImageFallback />}
          <p className="relative rounded-12 bg-lime px-24 py-16 font-display font-semibold text-primary-green max-mob:px-16 max-mob:py-8">
            Video coming soon
          </p>
        </div>
      )}
    </dialog>
  );
}
