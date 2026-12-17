"use client";

import Image from "next/image";
import { ImageFallback, ImageSpinner, useImageLoaded } from "@/components/ui/ImageSpinner";

/**
 * Reproduces a Figma image crop. `frame` = [w, h] of the visible frame,
 * `box` = [x, y, w, h] of the full image positioned inside it (Figma px). Optional `transform` = CSS transform (flipped photos).
 * Parent must be `relative overflow-hidden`. `spinner={false}` skips the loading spinner (for parents that show their own).
 */
export default function Crop({ src, alt = "", frame, box, priority = false, loading, quality, sizes = "(max-width: 1000px) 100vw, 50vw", className = "", transform, onLoad, spinner = true }) {
  const [x, y, w, h] = box;
  const { loaded, failed, bind } = useImageLoaded(onLoad);
  if (!src || failed) return <ImageFallback />;
  return (
    <>
      {spinner && !loaded && <ImageSpinner />}
      <Image
        src={src}
        alt={alt}
        width={Math.round(w * 4)}
        height={Math.round(h * 4)}
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={loading}
        draggable={false}
        {...bind}
        className={`pointer-events-none absolute block max-w-none object-cover ${className}`}
        style={{
          left: `${(100 * x) / frame[0]}%`,
          top: `${(100 * y) / frame[1]}%`,
          width: `${(100 * w) / frame[0]}%`,
          height: `${(100 * h) / frame[1]}%`,
          transform,
        }}
      />
    </>
  );
}
