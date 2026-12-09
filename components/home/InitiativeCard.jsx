import Image from "next/image";
import Link from "next/link";
import Crop from "@/components/ui/Crop";
import Icon from "@/components/ui/Icon";

// Same 48px height as the dove badge, text centred in it (trim-caps removes the extra space above capitals)
const tagCls = "grid h-48 place-items-center rounded-full border border-current px-16";

/**
 * One home carousel card. The home page lists ongoing initiatives only, so the dove badge (top right) marks "ongoing"
 * and, with the project type tag (top left, level with it), is always shown. Hover: bottom shade grows, caption lifts,
 * the tag and badge turn lime-soft, "Explore more" appears. Highlighted cards ("Highlight on home page") are lime.
 */
export default function InitiativeCard({ item, primary, offscreen = false, onSelect, onOpen }) {
  const accent = item.highlight;
  return (
    <Link
      href={`/our-initiatives/${item.slug}`}
      tabIndex={primary ? 0 : -1}
      aria-hidden={offscreen || undefined}
      onClick={(e) => {
        // A side card: clicking it brings it to the centre, but its "Explore more" button opens the page right away.
        if (!primary && !e.target.closest("[data-explore]")) {
          e.preventDefault();
          onSelect();
        } else onOpen?.();
      }}
      className={`group relative isolate block aspect-[544/560] w-full rounded-24 border border-white bg-lime shadow-[0_4px_calc(80*var(--u))_calc(10*var(--u))_#0003] hover:z-10 hover:text-lime-soft focus-visible:z-10 focus-visible:text-lime-soft max-mob:rounded-16 ${accent ? "text-lime-soft" : "text-primary-white"}`}
    >
      <span className="absolute inset-0 overflow-hidden rounded-[inherit]">
        {item.crop ? (
          <Crop src={item.imageUrl} frame={[542, 558]} box={item.crop} sizes="(max-width: 680px) 76vw, 544px" loading="eager" />
        ) : (
          <Image src={item.imageUrl} alt={item.imageAlt} fill sizes="(max-width: 680px) 76vw, 544px" loading="eager" draggable={false} className="pointer-events-none object-cover" />
        )}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-primary-green/90 to-transparent" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-primary-green/90 to-transparent transition-[height] duration-300 group-hover:h-[72.76%] group-focus-visible:h-[72.76%]" />

        <span className="absolute top-23 left-23 flex font-display text-badge font-semibold uppercase leading-[1.1] tracking-[0.08em] text-lime group-hover:text-lime-soft">
          <span className={tagCls}>
            <span className="trim-caps">{item.typeLabel}</span>
          </span>
        </span>

        <span className="absolute top-23 right-23 grid size-48 place-items-center rounded-full border border-white bg-lime group-hover:bg-lime-soft">
          <Icon src="/images/initiatives/dove-badge.webp" className="aspect-square w-38 object-cover" />
        </span>
      </span>

      <span className="pointer-events-none absolute bottom-[7.32%] left-1/2 grid w-[95%] -translate-x-1/2 justify-items-center gap-8 text-center transition-[bottom] duration-300 group-hover:bottom-[10.89%] group-focus-visible:bottom-[10.89%]">
        <span className="font-display text-[calc(42*var(--u))] font-semibold leading-none whitespace-pre-line max-mob:text-[clamp(25px,7.4vw,36px)]">
          {item.cardTitle || item.title}
        </span>
        <span className="inline-flex items-center gap-4 text-lime group-hover:text-lime-soft">
          <Icon src={item.pin || (accent ? "/icons/pin-lime.svg" : "/icons/pin.svg")} className="h-auto w-12 group-hover:hidden" />
          <Icon src="/icons/pin-hover.svg" className="hidden h-auto w-12 group-hover:block" />
          {item.region}
        </span>
      </span>

      <span
        aria-hidden="true"
        data-explore
        className="pointer-events-none absolute top-[94.64%] left-1/2 inline-flex -translate-x-1/2 scale-[0.43] items-center gap-8 whitespace-nowrap rounded-8 bg-lime-soft px-24 py-16 font-display text-nav font-medium capitalize leading-none text-primary-green opacity-0 transition duration-300 group-hover:scale-100 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:pointer-events-auto group-focus-visible:opacity-100"
      >
        Explore more
        <span className="grid size-24 place-items-center rounded-full bg-white">
          <Icon src="/icons/explore-arrow-hover.svg" className="h-auto w-[calc(5.76*var(--u))]" />
        </span>
      </span>
    </Link>
  );
}