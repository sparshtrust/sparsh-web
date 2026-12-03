import Icon from "./Icon";

/** Play button: the centre (disc + triangle) stays still while the ring of "Play Video" text turns clockwise.
 *  `name` = "about" | "story" (two sizes of the same artwork). */
export default function PlayBadge({ name, className = "" }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute block aspect-square ${className}`}>
      <Icon src={`/icons/play-${name}-center.svg`} className="absolute inset-0 h-full w-full" />
      <Icon src={`/icons/play-${name}-ring.svg`} className="absolute inset-0 h-full w-full animate-spin [animation-duration:28s] motion-reduce:animate-none" />
    </span>
  );
}
