"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Badge from "@/components/ui/Badge";
import CarouselArrow from "@/components/ui/CarouselArrow";
import Container from "@/components/ui/Container";
import TestimonialPhotos from "./TestimonialPhotos";

const FADE_MS = 250;
const wrap = (v, n) => (v + n) % n;
const GROW_MS = 600; // "Read more" / "Read less": slow, gentle height change
const CLAMP_LINES = 5; // quotes longer than this are cut with "Read more"; shorter ones are padded to the same height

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
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(true); // the line cut is on; it is lifted while growing and restored once folded back
  const [shown, setShown] = useState(0); // the testimonial whose words are on screen; catches up to `index` after the fade-out
  useEffect(() => {
    if (shown === index) return;
    const id = setTimeout(() => {
      setShown(index);
      setExpanded(false); // each testimonial starts collapsed
      setClamped(true);
      if (quoteRef.current) quoteRef.current.style.height = "";
    }, FADE_MS);
    return () => clearTimeout(id);
  }, [index, shown]);
  const visible = shown === index;

  // "Read more": the quote is cut after CLAMP_LINES lines; the button only appears when the text really is cut.
  const quoteRef = useRef(null);
  const timer = useRef(0);
  const [cut, setCut] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const el = quoteRef.current;
    if (!el || expanded || !clamped) return;
    const measure = () => setCut(el.scrollHeight > el.clientHeight + 1);
    measure();
    const ro = new ResizeObserver(measure); // re-check when the column width changes
    ro.observe(el);
    return () => ro.disconnect();
  }, [shown, expanded, clamped]);

  // Height is animated by hand (line-clamp itself cannot be animated): pin the current height, lift/restore the cut, then move to the target.
  /* eslint-disable react-hooks/immutability -- the height is driven directly on the DOM node so it can transition */
  const toggle = () => {
    const el = quoteRef.current;
    clearTimeout(timer.current);
    const from = el.offsetHeight;
    el.style.height = `${from}px`;
    if (!expanded) {
      flushSync(() => {
        setClamped(false);
        setExpanded(true);
      });
      void el.offsetHeight; // commit the starting height before changing it
      el.style.height = `${el.scrollHeight}px`;
      timer.current = setTimeout(() => (el.style.height = ""), GROW_MS + 50); // back to auto so resizing still works
    } else {
      setExpanded(false);
      const lines = CLAMP_LINES * parseFloat(getComputedStyle(el).lineHeight);
      void el.offsetHeight;
      el.style.height = `${lines}px`;
      timer.current = setTimeout(() => {
        setClamped(true);
        el.style.height = "";
      }, GROW_MS + 50);
    }
  };
  /* eslint-enable react-hooks/immutability */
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
        {/* Up to 768px (one column) the two wrappers use `contents`, so the badge can sit above the photo: badge, photo, words, controls */}
        <TestimonialPhotos photos={photos} layers={layers} onSettled={() => setLayers((stack) => stack.slice(-1))} className="max-[768px]:order-2" />

        <div className="flex flex-col items-start justify-between gap-24 max-[768px]:contents">
          <div className="max-[768px]:contents">
            <Badge className="max-[768px]:order-1">{badge}</Badge>
            <div
              aria-live="polite"
              style={{ transitionDuration: `${FADE_MS}ms` }}
              className={`transition-opacity ease-in-out max-[768px]:order-3 motion-reduce:transition-none ${visible ? "opacity-100" : "opacity-0"}`}
            >
              <blockquote
                ref={quoteRef}
                id="testimonial-quote"
                style={{ WebkitLineClamp: clamped ? CLAMP_LINES : undefined, minHeight: `${CLAMP_LINES * 1.45}em`, transitionDuration: `${GROW_MS}ms` }}
                className={`mt-24 mb-16 text-justify font-display text-[max(15px,calc(20*var(--u)))] font-medium leading-[1.45] max-[768px]:mt-0 max-mob:text-left max-mob:text-[16px] overflow-hidden transition-[height] ease-in-out motion-reduce:transition-none ${clamped ? "[display:-webkit-box] [-webkit-box-orient:vertical]" : ""}`}
              >
                “{quote}”
              </blockquote>
              {(cut || expanded) && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls="testimonial-quote"
                  onClick={toggle}
                  className="-mt-8 mb-16 block font-display text-[max(14px,calc(16*var(--u)))] font-semibold text-lime underline underline-offset-4 hover:text-lime-soft"
                >
                  {expanded ? "Read less" : "Read more"}
                </button>
              )}
              <cite className="font-display text-[max(16px,calc(24*var(--u)))] font-bold not-italic leading-[1.1] max-mob:text-[20px]">{author}</cite>
            </div>
          </div>

          <div role="group" aria-label="Testimonial slider" className="flex items-center justify-center gap-24 max-[768px]:order-4 max-[768px]:gap-12 max-[768px]:self-center">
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