"use client";

import Image from "@/components/ui/ImageSpinner";
import { useEffect, useRef, useState } from "react";
import Badge from "@/components/ui/Badge";

/** Cream rounded section: one row per press item (date badge, title, text on one side; the clipping on the other, alternating).
 *  Hover enlarges a clipping a little; click opens a preview (<dialog>) with a close button. Esc or a click outside also closes it. */
export default function MediaList({ items }) {
  const dialog = useRef(null);
  const [current, setCurrent] = useState(items[0]);

  // The preview uses the plain /public file (no image-optimizer round trip). All of them are fetched and decoded once the page is idle,
  // so opening any clipping is instant and never shows the previous one while the new one loads.
  const warmed = useRef(new Set());
  const warm = (item) => {
    if (warmed.current.has(item.image.src)) return;
    warmed.current.add(item.image.src);
    const im = new window.Image();
    im.decoding = "async";
    im.src = item.image.src;
    im.decode?.().catch(() => {});
  };
  useEffect(() => {
    const run = () => items.forEach(warm);
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(run, { timeout: 3000 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(run, 1500);
    return () => clearTimeout(id);
  }, [items]);

  const open = (item) => {
    warm(item);
    setCurrent(item);
    dialog.current?.showModal();
  };

  return (
    <>
      <section aria-label="Media coverage" className="rounded-t-42 bg-primary-white pt-[56px] pb-0 text-primary-green mob:pt-[calc(115*var(--u))] max-mob:rounded-t-[22px]">
        <ul className="mx-auto grid w-[min(calc(1240*var(--u)),calc(100%-2*var(--gutter)))] gap-[calc(160*var(--u))] max-mob:w-[calc(100%-2*var(--gutter))] max-mob:gap-[56px]">
          {items.map((item, i) => {
            const flip = i % 2 === 1;
            return (
              <li
                key={item.id}
                className="grid grid-cols-2 items-center max-mob:grid-cols-1 max-mob:gap-y-[28px]"
              >
                <div className={`grid justify-items-start gap-[max(14px,calc(20*var(--u)))] max-mob:gap-[16px] ${flip ? "order-2 pl-[calc(75*var(--u))] max-mob:order-1 max-mob:pl-0" : "pr-[calc(75*var(--u))] max-mob:pr-0"}`}>
                  <Badge tone="green" className="uppercase">{item.dateLabel}</Badge>
                  <h2 className="max-w-[calc(640*var(--u))] max-tab:max-w-none">{item.title}</h2>
                  <p className="max-w-[calc(480*var(--u))] text-[max(16px,calc(18*var(--u)))] max-tab:max-w-none max-mob:text-[16px]">{item.text}</p>
                </div>

                <div className={`${flip ? "order-1 justify-self-start" : "justify-self-end"} max-mob:order-2 max-mob:justify-self-stretch`}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`Open preview: ${item.title}, ${item.dateLabel}`}
                    onClick={() => open(item)}
                    onPointerEnter={() => warm(item)}
                    onFocus={() => warm(item)}
                    className={`group block aspect-[545/350] w-full cursor-zoom-in ${flip ? "-rotate-2" : "rotate-2"} max-mob:rotate-0`}
                  >
                    <span className="block h-full w-full overflow-hidden rounded-[max(10px,calc(16*var(--u)))] bg-white shadow-[0_0_40px_0_#0002] transition-transform duration-300 ease-out group-hover:scale-[1.06] motion-reduce:transition-none">
                      <Image
                        spinner={false}
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.w}
                        height={item.image.h}
                        sizes="(max-width: 680px) 90vw, 545px"
                        quality={90}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <dialog
        ref={dialog}
        aria-label={`${current.title}, ${current.dateLabel}`}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[92dvh] w-[min(92%,900px)] rounded-[20px] bg-primary-white p-0 text-primary-green backdrop:bg-[#011811c7]"
      >
        <div className="relative grid gap-12 p-[clamp(16px,3vw,28px)]">
          <div className="flex items-start justify-between gap-12">
            <div>
              <p className="font-display text-[14px] font-semibold uppercase">{current.dateLabel}</p>
              <h2 className="text-[clamp(22px,3.5vw,32px)] leading-[1.1]">{current.title}</h2>
            </div>
            <form method="dialog">
              <button type="submit" className="min-h-44 shrink-0 rounded-8 bg-lime px-14 py-8 font-display font-medium text-primary-green">Close</button>
            </form>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={current.image.src} src={current.image.src} alt={current.image.alt} width={current.image.w} height={current.image.h} decoding="sync" className="max-h-[72dvh] w-full rounded-12 bg-white object-contain" />
        </div>
      </dialog>
    </>
  );
}
