import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Crop from "@/components/ui/Crop";
import ShaderBackground from "@/components/ui/ShaderBackground";
import { howItWorks } from "@/lib/content/home";

export default function HowItWorks() {
  const { badge, title, steps, cta } = howItWorks;
  return (
    <section
      id="how-it-works"
      aria-labelledby="timeline-title"
      className="relative isolate grid min-h-900 grid-cols-2 overflow-clip bg-lime text-primary-green max-[768px]:min-h-0 max-[768px]:grid-cols-1"
    >
      <ShaderBackground variant="timeline" />

      <div className="relative overflow-hidden max-[768px]:hidden">
        <Crop src="/images/home/timeline.webp" alt="A young girl holding a plate of rice and dal" frame={[960, 900]} box={[0, 0, 959, 982]} sizes="(max-width: 680px) 100vw, 50vw" />
      </div>

      <div className="w-[min(75%,calc(600*var(--u)))] self-center justify-self-center py-70 max-tab:w-[84%] max-tab:py-50 max-[768px]:w-[calc(100%-2*var(--gutter))] max-[768px]:py-[var(--section-pad)]">
        <div className="grid gap-24">
          <Badge tone="green">{badge}</Badge>
          <h2 id="timeline-title">{title}</h2>
        </div>
        <ol className="my-42 grid gap-42 max-mob:my-28 max-mob:gap-24">
          {steps.map((s) => (
            <li key={s.title} className="grid gap-16">
              <h3 className="text-[max(15px,calc(18*var(--u)))] font-sans font-bold leading-[1.4] tracking-[-0.5px]">{s.title}</h3>
              <p className="text-primary-green/80">{s.text}</p>
            </li>
          ))}
        </ol>
        <Button href={cta.href} variant="dark">
          {cta.label}
        </Button>
      </div>
    </section>
  );
}