/** Small label with a square bullet shown above / beside section titles.
 *  Clash Display Semibold, uppercase. tone: "lime" (on dark) | "green" (on light) | "white". */
export default function Badge({ children, tone = "lime", className = "" }) {
  const color = tone === "green" ? "text-primary-green" : tone === "white" ? "text-primary-white" : "text-lime";
  return (
    <p
      className={`flex items-center gap-8 font-display text-badge font-semibold uppercase leading-[1.1] ${color} ${className}`}
    >
      <span aria-hidden="true" className="block aspect-square w-[max(6px,calc(8*var(--u)))] bg-current" />
      {children}
    </p>
  );
}