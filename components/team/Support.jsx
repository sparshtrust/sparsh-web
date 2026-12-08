import Button from "@/components/ui/Button";
import NoiseBackground from "@/components/ui/NoiseBackground";
import { support } from "@/lib/content/team";

// Lime rounded call-to-action panel: rings rising from the bottom, plus grain.
// The panel sits in a green wrapper that carries the same noise as the Team section above, so the spacing around it matches.
// tone "green" = noise around the panel (Our Team); "cream" = plain cream around it, no noise;
// "none" = no background at all, for when it sits inside another panel (initiative details); `className` adjusts the spacing.
export default function Support({ tone = "green", className = "pt-[calc(157*var(--u))] pb-[calc(131*var(--u))] max-mob:pt-[60px] max-mob:pb-[56px]" }) {
  return (
    <div className={`relative isolate ${className} ${tone === "cream" ? "bg-primary-white" : ""}`}>
      {tone === "green" && <NoiseBackground />}
      <section
        aria-labelledby="support-title"
        className="container-site relative isolate grid min-h-[calc(500*var(--u))] place-items-center overflow-clip rounded-[max(20px,calc(32*var(--u)))] bg-lime px-20 py-48 text-center text-primary-green"
      >
        {/* Lime rings rise from the bottom centre (the home ripple, recoloured and re-centred) */}
        <div
          aria-hidden="true"
          className="ripple pointer-events-none absolute inset-0 -z-10 opacity-90 [--ring-size:calc(170*var(--u))] [--ripple-a:#C6E463] [--ripple-b:#B6DC47] [--ripple-mid:#BEE055] [--ripple-x:50%] [--ripple-y:100%] max-mob:[--ring-size:90px]"
        />
        <NoiseBackground variant="soft" />
        <div className="flex flex-col items-center gap-[max(12px,calc(16*var(--u)))]">
          <h2 id="support-title" className="max-w-[calc(776*var(--u))] max-tab:max-w-[490px]">{support.title}</h2>
          <p className="max-w-[calc(680*var(--u))] text-[max(14px,calc(16*var(--u)))] max-tab:max-w-[490px]">{support.text}</p>
          <Button href={support.cta.href} variant="dark" className="mt-16 focus-visible:outline-primary-green">
            {support.cta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
