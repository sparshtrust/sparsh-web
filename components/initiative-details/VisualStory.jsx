"use client";

import Image from "@/components/ui/ImageSpinner";
import { useState } from "react";
import PlayBadge from "@/components/ui/PlayBadge";
import VideoPlayer from "@/components/ui/VideoPlayer";

/** The Visual story picture with its play button; opens the pop-up video player. Only rendered when the initiative has a video. */
export default function VisualStory({ title, video, poster }) {
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play the ${title} video`}
        className="group relative block aspect-[1067/600] w-full overflow-hidden rounded-[max(16px,calc(28.8*var(--u)))] bg-primary-green focus-visible:outline-primary-green"
      >
        {poster && (
          <Image
            spinner={false}
            src={poster.src}
            alt=""
            fill
            sizes="(max-width: 1000px) 90vw, 1070px"
            draggable={false}
            style={{ objectPosition: poster.position }}
            className="pointer-events-none object-cover transition-[scale] duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
          />
        )}
        <span aria-hidden="true" className="absolute inset-0 bg-primary-green/20" />
        <PlayBadge
          name="about"
          className="top-1/2 left-1/2 w-[max(180px,calc(431.25*var(--u)))] -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 group-hover:scale-[1.06]"
        />
      </button>
      {playing && <VideoPlayer title={`${title} video`} video={video} poster={poster?.src} onClose={() => setPlaying(false)} />}
    </>
  );
}
