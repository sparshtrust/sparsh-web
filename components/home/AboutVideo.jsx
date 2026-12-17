"use client";

import Image from "@/components/ui/ImageSpinner";
import { useState } from "react";
import { preconnect } from "react-dom";
import Crop from "@/components/ui/Crop";
import PlayBadge from "@/components/ui/PlayBadge";
import VideoPlayer from "@/components/ui/VideoPlayer";

const PICTURE = "/images/home/about-story.webp";

/** The About section's picture with its play button; opens the pop-up player. */
export default function AboutVideo({ video, poster, className }) {
  const [open, setOpen] = useState(false);
  if (video) preconnect("https://cdn.sanity.io");

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Play the Sparsh video" className={className}>
        {poster ? (
          <Image spinner={false} src={poster} alt="" fill sizes="(max-width: 1000px) 90vw, 700px" className="object-cover" />
        ) : (
          <Crop src={PICTURE} alt="Sparsh founders with a young girl, rescued goats and a calf" frame={[533, 333]} box={[-3, -25, 540, 383]} sizes="(max-width: 1000px) 90vw, 700px" />
        )}
        <PlayBadge name="about" className="top-1/2 left-1/2 w-[calc(431.25*var(--u))] -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 group-hover:scale-[1.06]" />
      </button>
      {open && <VideoPlayer title="Sparsh Trust video" video={video} poster={poster ?? PICTURE} onClose={() => setOpen(false)} />}
    </>
  );
}
