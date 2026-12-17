"use client";

import Image from "@/components/ui/ImageSpinner";
import Link from "next/link";
import { useState } from "react";
import Crop from "@/components/ui/Crop";
import Icon from "@/components/ui/Icon";

const SIZES = "(max-width: 680px) 90vw, (max-width: 1000px) 45vw, 400px";

/** Shimmering stand-in for a card (also the card's own background until its photo has loaded). */
export function ProjectCardSkeleton({ className = "" }) {
  return <div aria-hidden="true" className={`skeleton aspect-[544/560] w-full rounded-24 max-mob:rounded-16 ${className}`} />;
}

/**
 * Listing / related card. Same look as the home carousel card: the project type tag (top left) is always shown, level with the
 * dove badge (top right), which marks an ongoing project. No "Ongoing" text tag. Hover: bottom shade grows, caption lifts,
 * "Explore more" appears.
 * Everything inside is sized in container units (cqw), so the card looks the same at any column width.
 */
export default function ProjectCard({ item, delay = 0, ratio = "aspect-[544/560]", shadow = true }) {
  const [loaded, setLoaded] = useState(false);
  // The photo always paints over the shimmer as soon as it arrives; `loaded` only switches the shimmer off.
  const img = "pointer-events-none";
  return (
    <Link
      href={`/our-initiatives/${item.slug}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
      className={`group @container relative isolate block ${ratio} w-full animate-[card-in_500ms_cubic-bezier(0.22,1,0.36,1)_both] rounded-24 text-primary-white focus-visible:outline-primary-green motion-reduce:animate-none max-mob:rounded-16`}
    >
      <span className={`${loaded ? "bg-primary-green" : "skeleton"} absolute inset-0 overflow-hidden rounded-[inherit] border border-white ${shadow ? "shadow-[0_4px_calc(40*var(--u))_0_#06392a33]" : ""}`}>
        {item.crop ? (
          <Crop src={item.imageUrl} alt={item.imageAlt} frame={[542, 558]} box={item.crop} sizes={SIZES} className={img} onLoad={() => setLoaded(true)} spinner={false} />
        ) : (
          <Image spinner={false} src={item.imageUrl} alt={item.imageAlt} fill sizes={SIZES} draggable={false} onLoad={() => setLoaded(true)} className={`object-cover ${img}`} />
        )}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-primary-green/90 to-transparent" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-primary-green/90 to-transparent transition-[height] duration-300 group-hover:h-[72.76%] group-focus-visible:h-[72.76%]" />

        {/* Tag and badge share one height and top offset; the tag's text is centred in the pill (trim-caps drops the space above capitals) */}
        <span className="absolute top-[4.2cqw] left-[4.2cqw] grid h-[8.8cqw] min-h-[32px] place-items-center rounded-full border border-current px-[3cqw] font-display text-[max(10px,2.4cqw)] font-semibold uppercase tracking-[0.08em] leading-[1.1] text-lime">
          <span className="trim-caps whitespace-nowrap">{item.typeLabel}</span>
        </span>

        {item.status === "ongoing" && (
          <span className="absolute top-[4.2cqw] right-[4.2cqw] grid size-[8.8cqw] min-w-[32px] min-h-[32px] place-items-center rounded-full border border-white bg-lime">
            <Icon src="/images/initiatives/dove-badge.webp" className="aspect-square w-[70%] object-cover" />
          </span>
        )}
      </span>

      <span className="pointer-events-none absolute bottom-[7.32%] left-1/2 grid w-[92%] -translate-x-1/2 justify-items-center gap-[1.5cqw] text-center transition-[bottom] duration-300 group-hover:bottom-[12.5%] group-focus-visible:bottom-[12.5%] group-hover:text-lime-soft group-focus-visible:text-lime-soft">
        <span className="font-display text-[7.7cqw] font-semibold leading-none whitespace-pre-line">{item.cardTitle || item.title}</span>
        <span className="inline-flex items-center gap-[0.8cqw] text-[max(12px,2.9cqw)] text-lime group-hover:text-lime-soft">
          <Icon src="/icons/pin-lime.svg" className="h-auto w-[max(10px,2.2cqw)] group-hover:hidden" />
          <Icon src="/icons/pin-hover.svg" className="hidden h-auto w-[max(10px,2.2cqw)] group-hover:block" />
          {item.region}
        </span>
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[94.64%] left-1/2 inline-flex -translate-x-1/2 scale-[0.43] items-center gap-[1.5cqw] whitespace-nowrap rounded-[1.5cqw] bg-lime-soft px-[4.4cqw] py-[2.9cqw] font-display text-[max(12px,3.3cqw)] font-medium leading-none text-primary-green opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
      >
        Explore more
        <span className="grid size-[4.4cqw] min-w-[18px] min-h-[18px] place-items-center rounded-full bg-white">
          <Icon src="/icons/explore-arrow-hover.svg" className="h-auto w-[28%]" />
        </span>
      </span>
    </Link>
  );
}
