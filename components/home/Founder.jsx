"use client";

import { useEffect, useState } from "react";
import Crop from "@/components/ui/Crop";
import SpringDrag from "@/components/ui/SpringDrag";

const FRAME = [636.67, 655.4];

const FOUNDERS = {
  maharshi: {
    name: "Maharshi Dave",
    position: "tab:absolute tab:top-[calc(182.3*var(--u))] tab:left-[40.72%]",
    bg: { src: "/images/initiatives/vrindavan.webp", box: [-59.57, -49.37, 725.26, 967.014], sizes: "725px" },
    cutout: { src: "/images/team/maharshi-cutout.webp", box: [-72.28, -46.51, 237.62, 248.06], sizes: "760px", cls: "left-[24.61%] top-[19.87%] h-[62.1%] w-[50.05%]" },
    nameCls: "left-[calc(50%-16.55*var(--u))] top-[8.41%] [&_h3]:text-[calc(37.451*var(--u))] [&_p]:text-[calc(18.726*var(--u))]",
    card: "rotate-[4deg]",
  },
  rutu: {
    name: "Rutu Dave",
    position: "tab:absolute tab:top-[calc(639.4*var(--u))] tab:left-[8.04%]",
    // Box covers the whole frame (height >= 655.4): a gap here let the card edge / top gradient show as a stray line
    bg: { src: "/images/home/collage-1.webp", box: [-74, 0, 978.9, 655.4], sizes: "980px" },
    cutout: { src: "/images/team/rutu-cutout.webp", box: [-15.41, -8.26, 166.24, 108.27], sizes: "980px", cls: "left-[3.29%] top-[7.75%] h-[91.75%] w-[91.87%]" },
    nameCls: "left-[calc(50%+16.11*var(--u))] top-[7.89%] [&_h3]:text-[calc(37.429*var(--u))] [&_p]:text-[calc(18.714*var(--u))]",
    card: "-rotate-[4deg]",
  },
};

const LAYERS = 2; // background photo + cut-out portrait
const GIVE_UP_MS = 8000; // reveal anyway if an image never reports back

/** Co-founder photo card: tilted, and draggable on a "string" that pulls it back into place.
 *  On phones it is a plain upright card. */
export default function Founder({ id }) {
  const f = FOUNDERS[id];
  // The card's picture layers stay hidden (a soft pulsing placeholder shows instead) until both photos have loaded,
  // then they fade in together, so the stacked layers never appear one by one.
  const [loaded, setLoaded] = useState(0);
  const [giveUp, setGiveUp] = useState(false);
  const ready = loaded >= LAYERS || giveUp;
  const onLoad = () => setLoaded((n) => n + 1);
  useEffect(() => {
    const t = setTimeout(() => setGiveUp(true), GIVE_UP_MS);
    return () => clearTimeout(t);
  }, []);
  return (
    // z-10 on both cards: they pass over the section's text and buttons, while DOM order keeps Rutu above Maharshi.
    <div className={`relative z-10 aspect-[636.67/655.4] w-[calc(636.67*var(--u))] max-tab:w-[92%] max-tab:justify-self-center max-mob:w-[min(100%,420px)] ${f.position}`}>
      <SpringDrag className="h-full w-full">
        <div
          className={`relative isolate h-full w-full overflow-clip rounded-[calc(28.088*var(--u))] border-[max(1px,calc(2.341*var(--u)))] border-white bg-lime shadow-[0_4px_calc(93.6*var(--u))_calc(11.7*var(--u))_#0003] max-mob:rotate-0 ${f.card}`}
        >
          {/* Placeholder: a soft pulse on the lime card until the photos are ready */}
          <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-br from-lime to-lime-soft motion-safe:animate-pulse transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`} />
          <div role="status" aria-label={`Loading ${f.name}'s photo`} className={`absolute inset-0 grid place-items-center transition-opacity duration-300 ${ready ? "pointer-events-none opacity-0" : "opacity-100"}`}>
            <span aria-hidden="true" className="size-[calc(56*var(--u))] min-h-[32px] min-w-[32px] rounded-full border-[3px] border-primary-green/25 border-t-primary-green motion-safe:animate-spin motion-reduce:border-t-primary-green/60" />
          </div>
          <div className={`founder-layers absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${ready ? "opacity-100" : "opacity-0"}`}>
            <Crop src={f.bg.src} frame={FRAME} box={f.bg.box} sizes={f.bg.sizes} quality={90} onLoad={onLoad} spinner={false} />
            <div className="absolute inset-x-0 top-0 h-[66%] bg-gradient-to-b from-primary-green to-transparent" />
            <div className={`absolute overflow-hidden ${f.cutout.cls}`}>
              <Crop src={f.cutout.src} alt={f.name} frame={[100, 100]} box={f.cutout.box} sizes={f.cutout.sizes} quality={90} onLoad={onLoad} spinner={false} />
            </div>
            <div className={`absolute grid -translate-x-1/2 gap-[calc(4.681*var(--u))] whitespace-nowrap text-center text-lime ${f.nameCls}`}>
              <h3 className="font-semibold leading-[1.1]">{f.name}</h3>
              <p>Co-founder</p>
            </div>
          </div>
          <noscript>
            <style>{".founder-layers{opacity:1!important}"}</style>
          </noscript>
        </div>
      </SpringDrag>
    </div>
  );
}
