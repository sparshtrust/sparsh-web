import Link from "next/link";
import Icon from "./Icon";

const base =
  "group relative inline-flex w-fit items-center justify-center gap-8 whitespace-nowrap rounded-8 px-24 py-16 font-display text-nav font-medium capitalize leading-none max-mob:min-h-[44px] max-mob:w-full";

const variants = {
  lime: "bg-lime text-primary-green focus-visible:outline-lime",
  dark: "bg-primary-green text-primary-white",
};

const circle =
  "grid size-24 shrink-0 place-items-center rounded-full bg-primary-white transition-all duration-300 ease-out";
const arrowImg = "h-auto w-[calc(5.76*var(--u))]";
const motion = "group-hover:translate-x-[calc(32*var(--u))] group-focus-visible:translate-x-[calc(32*var(--u))]";

/**
 * Primary CTA. The ONLY hover effect (project-wide, no colour change):
 * the label slides right while the arrow on the right shrinks away and a new arrow grows in on the left.
 * Renders <Link> when `href` is given, otherwise <button>.
 * `loading` (buttons only): disables it, drops the hover motion and swaps the arrow for a spinner.
 */
export default function Button({ children, href, onClick, variant = "lime", className = "", loading = false, ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  // The content hugs itself inside the button, so the left arrow always lands next to the label (also in full-width buttons)
  const inner = loading ? (
    <span className="relative inline-flex items-center gap-8">
      <span>{children}</span>
      <span className={circle} aria-hidden="true">
        <span className="size-[60%] animate-spin rounded-full border-2 border-primary-green/25 border-t-primary-green" />
      </span>
    </span>
  ) : (
    <span className="relative inline-flex items-center gap-8">
      <span className={`transition-transform duration-300 ease-out ${motion}`}>{children}</span>
      <span className={`${circle} group-hover:scale-[0.33] group-hover:opacity-0 group-focus-visible:scale-[0.33] group-focus-visible:opacity-0`}>
        <Icon src="/icons/arrow-cta.svg" className={arrowImg} />
      </span>
      <span
        aria-hidden="true"
        className={`${circle} absolute top-1/2 left-0 -translate-y-1/2 scale-[0.25] opacity-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100`}
      >
        <Icon src="/icons/arrow-cta-left.svg" className={arrowImg} />
      </span>
    </span>
  );
  return href ? (
    <Link href={href} onClick={onClick} className={cls} {...props}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cls} {...props} disabled={loading || props.disabled} aria-busy={loading || undefined}>
      {inner}
    </button>
  );
}