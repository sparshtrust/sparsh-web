import Button from "@/components/ui/Button";
import Crop from "@/components/ui/Crop";
import { hero, heroCollage } from "@/lib/content/home";
import HeroTrail from "./HeroTrail";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(100svh,720px)] flex-col items-center justify-center overflow-clip bg-primary-green bg-[url('/backgrounds/hero.svg')] bg-top bg-no-repeat pt-[calc(96*var(--u)+clamp(0px,(100svh_-_640px)*0.25,112px))] pb-100 [background-size:min(100%,1920px)_auto] max-mob:min-h-0 max-mob:pt-[132px] max-mob:pb-[60px] max-mob:[background-size:1920px_auto]"
    >
      {/* Cursor-trail photos (mouse devices) */}
      <HeroTrail images={heroCollage.map((c) => c.src)} />

      <div className="relative mx-auto flex w-[min(calc(1082*var(--u)),calc(100%-2*var(--gutter)))] flex-col items-center gap-16 text-center max-mob:items-start max-mob:text-left max-tab:w-[min(82%,760px)] max-mob:w-[calc(100%-2*var(--gutter))] max-mob:gap-[18px]">
        <h1 id="hero-title" className="capitalize relative z-10 text-h1 leading-none max-tab:text-[clamp(48px,6.5vw,66px)] max-mob:text-[clamp(38px,9.4vw,60px)]">
          {hero.title}
        </h1>
        <p className="relative z-10 w-[min(100%,calc(668*var(--u)))] text-[16px] max-tab:w-[min(100%,550px)]">{hero.text}</p>
        <Button href={hero.cta.href} className="relative z-30 mt-16 min-h-56 max-tab:min-h-[44px]">
          {hero.cta.label}
        </Button>
      </div>

      {/* Static collage: touch tablets only (no hover to drive the trail); phones show just the text */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative left-1/2 z-10 mt-40 hidden motion-reduce:block h-[calc(233*var(--cu))] w-[calc(765.8*var(--cu))] -translate-x-[59.72%] [--cu:var(--u)] max-mob:[--cu:min(0.63px,0.102vw)] pointer-coarse:block max-mob:hidden!"
      >
        {heroCollage.map(({ src, frame, box, x, y }) => (
          <div
            key={src}
            className="absolute overflow-hidden rounded-[6%/9.6%] bg-primary-white"
            style={{
              width: `${(100 * frame[0]) / 765.8}%`,
              left: `${(100 * (x - frame[0] / 2 - 352.2)) / 765.8}%`,
              top: `${(100 * (y - 752)) / 233}%`,
              aspectRatio: `${frame[0]} / ${frame[1]}`,
            }}
          >
            <Crop src={src} frame={frame} box={box} sizes="400px" />
          </div>
        ))}
      </div>
    </section>
  );
}
