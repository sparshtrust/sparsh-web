"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted, looping background video laid over the still image. It stays invisible until it is actually playing,
 * so the image shows with no gap. Downloads only when the section is near the screen, pauses when it leaves,
 * and is skipped for users who prefer reduced motion.
 */
export default function StoriesVideo({ src }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        if (!video.src) video.src = src;
        video.play().catch(() => {}); // autoplay blocked: the image simply stays
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
    />
  );
}
