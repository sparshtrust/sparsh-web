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

/** Co-founder photo card: tilted, and draggable on a "string" that pulls it back into place.
 *  On phones it is a plain upright card. */
export default function Founder({ id }) {
  const f = FOUNDERS[id];
  return (
    // z-10 on both cards: they pass over the section's text and buttons, while DOM order keeps Rutu above Maharshi.
    <div className={`relative z-10 aspect-[636.67/655.4] w-[calc(636.67*var(--u))] max-tab:w-[92%] max-tab:justify-self-center max-mob:w-[min(100%,420px)] ${f.position}`}>
      <SpringDrag className="h-full w-full">
        <div
          className={`relative isolate h-full w-full overflow-clip rounded-[calc(28.088*var(--u))] border-[max(1px,calc(2.341*var(--u)))] border-white bg-lime shadow-[0_4px_calc(93.6*var(--u))_calc(11.7*var(--u))_#0003] max-mob:rotate-0 ${f.card}`}
        >
          <Crop src={f.bg.src} frame={FRAME} box={f.bg.box} sizes={f.bg.sizes} quality={90} />
          <div className="absolute inset-x-0 top-0 h-[66%] bg-gradient-to-b from-primary-green to-transparent" />
          <div className={`absolute overflow-hidden ${f.cutout.cls}`}>
            <Crop src={f.cutout.src} alt={f.name} frame={[100, 100]} box={f.cutout.box} sizes={f.cutout.sizes} quality={90} />
          </div>
          <div className={`absolute grid -translate-x-1/2 gap-[calc(4.681*var(--u))] whitespace-nowrap text-center text-lime ${f.nameCls}`}>
            <h3 className="font-semibold leading-[1.1]">{f.name}</h3>
            <p>Co-founder</p>
          </div>
        </div>
      </SpringDrag>
    </div>
  );
}
