import Crop from "@/components/ui/Crop";

const FRAME = [636.67, 655.4];

const FOUNDERS = {
  maharshi: {
    name: "Maharshi Dave",
    position: "tab:absolute tab:top-[calc(182.3*var(--u))] tab:left-[40.72%] max-mob:ml-[12%]",
    bg: { src: "/images/initiatives/vrindavan.webp", box: [-59.57, -49.37, 725.26, 967.014] },
    cutout: { src: "/images/team/maharshi-cutout.webp", box: [-72.28, -46.51, 237.62, 248.06], cls: "left-[24.61%] top-[19.87%] h-[62.1%] w-[50.05%]" },
    nameCls: "left-[calc(50%-16.55*var(--u))] top-[8.41%] [&_h3]:text-[calc(37.451*var(--u))] [&_p]:text-[calc(18.726*var(--u))]",
    card: "rotate-[4deg] group-hover:rotate-[2deg] group-hover:scale-[0.9284] group-focus-visible:rotate-[2deg] group-focus-visible:scale-[0.9284]",
  },
  rutu: {
    name: "Rutu Dave",
    position: "tab:absolute tab:top-[calc(639.4*var(--u))] tab:left-[8.04%] max-mob:mr-[12%]",
    bg: { src: "/images/home/collage-1.webp", box: [-69.2, 2.01, 969.35, 649.01] },
    cutout: { src: "/images/team/rutu-cutout.webp", box: [-15.41, -8.26, 166.24, 108.27], cls: "left-[3.29%] top-[7.75%] h-[91.75%] w-[91.87%]" },
    nameCls: "left-[calc(50%+16.11*var(--u))] top-[7.89%] [&_h3]:text-[calc(37.429*var(--u))] [&_p]:text-[calc(18.714*var(--u))]",
    card: "-rotate-[4deg] group-hover:-rotate-[2deg] group-hover:scale-[0.9284] group-focus-visible:-rotate-[2deg] group-focus-visible:scale-[0.9284]",
  },
};

/** Co-founder photo card (tilts straight + glows on hover/focus). */
export default function Founder({ id }) {
  const f = FOUNDERS[id];
  const interactive = true; // both founder cards share the same hover state
  return (
    <div
      tabIndex={interactive ? 0 : undefined}
      className={`group aspect-[636.67/655.4] w-[calc(636.67*var(--u))] max-tab:w-[92%] max-tab:justify-self-center max-mob:w-[min(82%,350px)] ${f.position}`}
    >
      <div
        className={`relative isolate h-full w-full overflow-clip rounded-[calc(28.088*var(--u))] border-[max(1px,calc(2.341*var(--u)))] border-white bg-lime shadow-[0_4px_calc(93.6*var(--u))_calc(11.7*var(--u))_#0003] transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${f.card}`}
      >
        <Crop src={f.bg.src} frame={FRAME} box={f.bg.box} sizes="640px" />
        <div className="absolute inset-x-0 top-0 h-[66%] bg-gradient-to-b from-primary-green to-transparent" />
        <div className={`absolute overflow-hidden ${f.cutout.cls}`}>
          <Crop src={f.cutout.src} alt={f.name} frame={[100, 100]} box={f.cutout.box} sizes="640px" />
        </div>
        {interactive && (
          <div className="absolute inset-x-0 bottom-0 h-[52.7%] bg-gradient-to-b from-transparent to-lime-soft/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
        )}
        <div
          className={`absolute grid -translate-x-1/2 gap-[calc(4.681*var(--u))] whitespace-nowrap text-center text-lime transition-colors ${interactive ? "group-hover:text-lime-soft group-focus-visible:text-lime-soft" : ""} ${f.nameCls}`}
        >
          <h3 className="font-semibold leading-[1.1]">{f.name}</h3>
          <p>Co-founder</p>
        </div>
      </div>
    </div>
  );
}