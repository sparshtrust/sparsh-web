"use client";

import { useEffect, useState } from "react";
import Badge from "@/components/ui/Badge";
import CarouselArrow from "@/components/ui/CarouselArrow";
import Container from "@/components/ui/Container";
import TestimonialPhotos from "./TestimonialPhotos";

const FADE_MS = 250;
const wrap = (v, n) => (v + n) % n;

export default function TestimonialSlider({ badge, items: photos }) { // each item = quote + author + its photo
  // Stack of photos on screen: the last one is current, any below it are still being covered.
  const [layers, setLayers] = useState([{ id: 0, index: 0, dir: 0 }]);
  const index = layers.at(-1).index;
  const show = (pick, dir) =>
    setLayers((stack) => {
      const top = stack.at(-1);
      const next = pick(top.index);
      return next === top.index ? stack : [...stack.slice(-3), { id: top.id + 1, index: next, dir: dir ?? Math.sign(next - top.index) }];
    });
  // The words fade out, swap, and fade back in whenever the slide changes (photo and words stay one pair)
  const [shown, setShown] = useState(0); // the testimonial whose words are on screen; catches up to `index` after the fade-out
  useEffect(() => {
    if (shown === index) return;
    const id = setTimeout(() => setShown(index), FADE_MS);
    return () => clearTimeout(id);
  }, [index, shown]);
  const visible = shown === index;
  const { quote, author } = photos[shown];
  const change = (step) => show((i) => wrap(i + step, photos.length), step);

  const onKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    change(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <section
      aria-label="Testimonials"
      className="bg-primary-green bg-[url('/backgrounds/noise-green.png')] bg-[length:512px_512px] py-[var(--section-pad)]"
    >
      <Container
        onKeyDown={onKeyDown}
        className="grid grid-cols-[49.29%_36.61%] gap-x-[5.65%] max-tab:grid-cols-[47%_47%] max-tab:gap-x-[6%] max-[768px]:grid-cols-1 max-[768px]:gap-y-28"
      >
        <TestimonialPhotos photos={photos} layers={layers} onSettled={() => setLayers((stack) => stack.slice(-1))} />

        <div className="flex flex-col items-start justify-between gap-24">
          <div>
            <Badge>{badge}</Badge>
            <div
              aria-live="polite"
              style={{ transitionDuration: `${FADE_MS}ms` }}
              className={`transition-opacity ease-in-out motion-reduce:transition-none ${visible ? "opacity-100" : "opacity-0"}`}
            >
              <blockquote className="mt-24 mb-16 text-justify font-display text-[max(15px,calc(20*var(--u)))] font-medium leading-[1.45] max-mob:text-left max-mob:text-[16px]">
                “{quote}”
              </blockquote>
              <cite className="font-display text-[max(16px,calc(24*var(--u)))] font-bold not-italic leading-[1.1]">{author}</cite>
            </div>
          </div>

          <div role="group" aria-label="Testimonial slider" className="flex items-center justify-center gap-24 max-[768px]:gap-12 max-[768px]:self-center">
            <CarouselArrow direction="previous" subject="testimonial" className="bg-lime" onClick={() => change(-1)} />
            <div className="flex gap-4">
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  aria-label={`Show testimonial from ${p.author}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => show(() => i)}
                  className={`group grid h-32 min-w-12 place-items-center text-lime transition-[width] duration-300 ${i === index ? "w-24" : "w-9"}`}
                >
                  <span className={`h-[max(4px,calc(5*var(--u)))] rounded-[2px] transition-colors ${i === index ? "w-full bg-lime" : "w-[max(4px,calc(5*var(--u)))] bg-lime/50"}`} />
                </button>
              ))}
            </div>
            <CarouselArrow direction="next" subject="testimonial" className="bg-lime" onClick={() => change(1)} />
          </div>
        </div>
      </Container>
    </section>
  );
}