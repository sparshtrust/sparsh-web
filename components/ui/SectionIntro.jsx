import Badge from "./Badge";

/** Centered (left-aligned on mobile) badge + h2 + paragraph (+ optional CTA as children). Reused across pages.
 *  Override `gap`, `titleWidth`, `textWidth` for sections whose Figma widths differ. */
export default function SectionIntro({
  badge,
  title,
  titleId,
  text,
  tone = "lime",
  gap = "gap-24 max-mob:gap-16",
  titleWidth = "max-w-850 max-tab:max-w-[min(100%,650px)]",
  textWidth = "max-w-828 max-tab:max-w-[min(100%,650px)]",
  className = "",
  children,
}) {
  return (
    <div className={`container-site flex flex-col items-center text-center max-mob:items-start max-mob:text-left ${gap} ${className}`}>
      {badge && <Badge tone={tone}>{badge}</Badge>}
      <h2 id={titleId} className={titleWidth}>
        {title}
      </h2>
      {text && <p className={textWidth}>{text}</p>}
      {children}
    </div>
  );
}