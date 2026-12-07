import Link from "next/link";
import Icon from "./Icon";

const circle = "grid size-[18px] shrink-0 place-items-center rounded-full bg-lime transition-all duration-300 ease-out";
const arrowImg = "h-auto w-[4.5px]";
const motion = "group-hover:translate-x-[22px] group-focus-visible:translate-x-[22px]";

/** Text link: lime label + small lime circle with a chevron (no button box). Same hover as <Button>:
 *  the label slides right while the arrow shrinks away and a new one grows in on the left.
 *  `stretch` makes the whole parent card clickable (the parent must clip with overflow-hidden). */
export default function ArrowLink({ children, href, stretch = false, className = "", ...props }) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex font-normal! items-center gap-[4px] whitespace-nowrap font-display text-nav  capitalize leading-none text-lime focus-visible:outline-lime ${stretch ? "after:absolute after:-inset-[9999px] after:content-['']" : ""} ${className}`}
      {...props}
    >
      <span className={`transition-transform duration-300 ease-out  ${motion}`}>{children}</span>
      <span className={`${circle} group-hover:scale-[0.33] group-hover:opacity-0 group-focus-visible:scale-[0.33] group-focus-visible:opacity-0`}>
        <Icon src="/icons/arrow-cta.svg" className={arrowImg} />
      </span>
      <span
        aria-hidden="true"
        className={`${circle} absolute top-1/2 left-0 -translate-y-1/2 scale-[0.25] opacity-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100`}
      >
        <Icon src="/icons/arrow-cta-left.svg" className={arrowImg} />
      </span>
    </Link>
  );
}
