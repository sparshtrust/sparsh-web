import Image from "next/image";

/**
 * Reproduces a Figma image crop. `frame` = [w, h] of the visible frame,
 * `box` = [x, y, w, h] of the full image positioned inside it (Figma px). Optional `transform` = CSS transform (flipped photos).
 * Parent must be `relative overflow-hidden`.
 */
export default function Crop({ src, alt = "", frame, box, priority = false, loading, quality, sizes = "(max-width: 1000px) 100vw, 50vw", className = "", transform, onLoad }) {
  const [x, y, w, h] = box;
  return (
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
      onLoad={onLoad}
      className={`pointer-events-none absolute block max-w-none object-cover ${className}`}
      style={{
        left: `${(100 * x) / frame[0]}%`,
        top: `${(100 * y) / frame[1]}%`,
        width: `${(100 * w) / frame[0]}%`,
        height: `${(100 * h) / frame[1]}%`,
        transform,
      }}
    />
  );
}