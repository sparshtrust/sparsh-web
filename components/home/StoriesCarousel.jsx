"use client";

import { useState } from "react";
import { preconnect } from "react-dom";
import CarouselArrow from "@/components/ui/CarouselArrow";
import Crop from "@/components/ui/Crop";
import PlayBadge from "@/components/ui/PlayBadge";
import VideoPlayer from "@/components/ui/VideoPlayer";

const wrap = (v, n) => ((v % n) + n) % n;
const OFFSETS = [-3, -2, -1, 0, 1, 2, 3];

// Per-offset layout: desktop x-offset (Figma px) + width. Mobile uses a pitch multiplier + central/neighbour widths.
// Offsets +/-3 are an extra off-screen slot so slides glide in/out instead of jumping across.
const SLOT = {
  "-3": "[--so:-2170] [--sw:calc(650*var(--u))] max-mob:[--sm:-3] max-mob:[--sw:var(--neighbor-width)]",
  "-2": "[--so:-1398.78] [--sw:calc(650*var(--u))] max-mob:[--sm:-2] max-mob:[--sw:var(--neighbor-width)]",
  "-1": "[--so:-759.111] [--sw:calc(533.333*var(--u))] max-mob:[--sm:-1] max-mob:[--sw:var(--neighbor-width)]",
  "0": "[--so:0] [--sw:calc(888.889*var(--u))] z-10 max-mob:[--sm:0] max-mob:[--sw:var(--central-width)]",
  "1": "[--so:759.111] [--sw:calc(533.333*var(--u))] max-mob:[--sm:1] max-mob:[--sw:var(--neighbor-width)]",
  "2": "[--so:1398.78] [--sw:calc(650*var(--u))] max-mob:[--sm:2] max-mob:[--sw:var(--neighbor-width)]",
  "3": "[--so:2170] [--sw:calc(650*var(--u))] max-mob:[--sm:3] max-mob:[--sw:var(--neighbor-width)]",
};

export default function StoriesCarousel({ items }) {
  // Ever-growing virtual position (see InitiativesCarousel): each slide keeps its identity so it glides, never jumps.
  const [pos, setPos] = useState(0);
  const current = wrap(pos, items.length);
  const [playing, setPlaying] = useState(null);
  // open the connection to the video CDN early, so playback starts sooner (no video data is downloaded)
  if (items.some((s) => s.video)) preconnect("https://cdn.sanity.io");
  const change = (step) => setPos((p) => p + step);
  const onKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    change(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <div role="region" aria-label="Sparsh Stories gallery" onKeyDown={onKeyDown} className="mt-120 max-tab:mt-62 max-mob:mt-46">
      <div className="relative h-500 max-mob:h-[calc(var(--central-width)*9/16)] max-mob:[--central-width:min(76vw,450px)] max-mob:[--neighbor-width:calc(var(--central-width)*0.6)] max-mob:[--story-pitch:calc((var(--central-width)+var(--neighbor-width))/2+12px)]">
        {OFFSETS.map((offset) => {
          const virtual = pos + offset;
          const story = items[wrap(virtual, items.length)];
          const center = offset === 0;
          const showLabel = Math.abs(offset) < 2;
          return (
            <button
              type="button"
              key={virtual}
              tabIndex={center ? 0 : -1}
              aria-hidden={Math.abs(offset) === 3 || undefined}
              aria-label={center ? `Play ${story.title}` : `Show ${story.title}`}
              onClick={() => {
                if (!center) setPos(virtual);
                else setPlaying(story);
              }}
              className={`group absolute top-1/2 isolate aspect-video w-[var(--sw)] -translate-x-1/2 -translate-y-1/2 left-[calc(50%+var(--so)*var(--u))] transition-[left,width] duration-[600ms] ease-[cubic-bezier(0.25,0.65,0.25,1)] max-mob:left-[calc(50%+var(--sm)*var(--story-pitch))] ${SLOT[offset]}`}
            >
              <span
                className={`absolute inset-0 overflow-hidden border bg-primary-green transition-[border-radius,border-color] duration-[600ms] ${center ? "rounded-24 border-white" : "rounded-16 border-white/55"}`}
              >
                <Crop src={story.image} alt={center ? story.alt || story.title : ""} frame={story.size} box={story.crop} sizes="(max-width: 680px) 76vw, 900px" loading="eager" />
              </span>
              <span
                className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-lime font-display font-semibold leading-[1.1] text-primary-green transition-opacity duration-500 ${showLabel ? "opacity-100" : "opacity-0"} ${center ? "rounded-12 px-24 py-16 text-[calc(28*var(--u))] max-mob:text-[11px]" : "rounded-8 px-[calc(15.874*var(--u))] py-[calc(10.583*var(--u))] text-[max(14px,calc(18.52*var(--u)))] max-mob:text-[11px]"}`}
              >
                {story.title}
              </span>
              <PlayBadge
                name="story"
                className={`top-1/2 left-1/2 w-[calc(575*var(--u))] -translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-300 group-hover:scale-[1.06] max-mob:w-[65%] ${center ? "opacity-100" : "opacity-0"}`}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-24 flex items-center justify-center gap-24">
        <CarouselArrow direction="previous" subject="story" icon="/icons/carousel-arrow-story.svg" onClick={() => change(-1)} />
        <p aria-live="polite" className="font-display text-[max(12px,calc(14*var(--u)))] font-semibold leading-[1.1] text-lime">
          <span className="text-[calc(20*var(--u))]">{String(current + 1).padStart(3, "0")}</span> / {String(items.length).padStart(3, "0")}
        </p>
        <CarouselArrow direction="next" subject="story" icon="/icons/carousel-arrow-story.svg" onClick={() => change(1)} />
      </div>

      {playing && <VideoPlayer title={playing.title} video={playing.video} poster={playing.image} onClose={() => setPlaying(null)} />}
    </div>
  );
}