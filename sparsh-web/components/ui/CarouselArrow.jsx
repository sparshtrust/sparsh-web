import Icon from "./Icon";

/** Round prev/next arrow used by every carousel. */
export default function CarouselArrow({ direction = "next", onClick, subject, icon = "/icons/carousel-arrow.svg", className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${direction === "previous" ? "Previous" : "Next"} ${subject}`}
      className={`grid aspect-square w-[max(40px,calc(50*var(--u)))] flex-none place-items-center rounded-full bg-lime-soft text-primary-green shadow-[0_4px_10px_#0000000d] transition hover:scale-[1.07] hover:bg-primary-white focus-visible:outline-primary-white max-mob:w-[44px] ${className}`}
    >
      <Icon src={icon} className={`h-auto w-12 ${direction === "previous" ? "rotate-180" : ""}`} />
    </button>
  );
}