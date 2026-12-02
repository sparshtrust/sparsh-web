"use client";

import Image from "next/image";
import { useState } from "react";
import Badge from "@/components/ui/Badge";
import CarouselArrow from "@/components/ui/CarouselArrow";
import Container from "@/components/ui/Container";
import Crop from "@/components/ui/Crop";
import { testimonials } from "@/lib/content/home";

const wrap = (v, n) => (v + n) % n;

export default function Testimonials() {
  const { badge, quote, author, photos } = testimonials;
  const [index, setIndex] = useState(0);
  const change = (step) => setIndex((i) => wrap(i + step, photos.length));
  const photo = photos[index];

  const onKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    change(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <section
      aria-label="Testimonials"
      className="bg-primary-green bg-[url('/backgrounds/testimonials.svg')] bg-center py-[var(--section-pad)] [background-size:max(100%,calc(1974*var(--u)))_auto]"
    >
      <Container
        onKeyDown={onKeyDown}
        className="grid grid-cols-[49.29%_36.61%] gap-x-[5.65%] max-tab:grid-cols-[47%_47%] max-tab:gap-x-[6%] max-mob:grid-cols-1 max-mob:gap-y-28"
      >
        <figure
          aria-label={photo.label}
          aria-live="polite"
          className="relative aspect-[828/620] overflow-hidden rounded-24 bg-[#6f4747] max-tab:self-start"
        >
          {photo.crop ? (
            <Crop key={photo.src} src={photo.src} alt={photo.label} frame={[828, 620]} box={photo.crop} sizes="(max-width: 680px) 90vw, 830px" />
          ) : (
            <Image key={photo.src} src={photo.src} alt={photo.label} fill sizes="(max-width: 680px) 90vw, 830px" className="object-cover" />
          )}
        </figure>

        <div className="flex flex-col items-start justify-between gap-24">
          <div>
            <Badge>{badge}</Badge>
            <blockquote className="mt-24 mb-16 text-justify font-display text-[max(17px,calc(24*var(--u)))] font-medium leading-[1.4] max-mob:text-left">
              {quote}
            </blockquote>
            <cite className="font-display text-[max(16px,calc(20*var(--u)))] font-semibold not-italic leading-[1.1]">{author}</cite>
          </div>

          <div role="group" aria-label="Testimonial photo gallery" className="flex items-center justify-center gap-24 max-mob:gap-12">
            <CarouselArrow direction="previous" subject="testimonial photo" className="bg-lime" onClick={() => change(-1)} />
            <div className="flex gap-4">
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  aria-label={`Show photo: ${p.label}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={`group grid h-32 min-w-12 place-items-center text-lime transition-[width] duration-300 ${i === index ? "w-24" : "w-9"}`}
                >
                  <span className={`h-[max(4px,calc(5*var(--u)))] rounded-[2px] transition-colors ${i === index ? "w-full bg-lime" : "w-[max(4px,calc(5*var(--u)))] bg-lime/50"}`} />
                </button>
              ))}
            </div>
            <CarouselArrow direction="next" subject="testimonial photo" className="bg-lime" onClick={() => change(1)} />
          </div>
        </div>
      </Container>
    </section>
  );
}