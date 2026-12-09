import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Crop from "@/components/ui/Crop";
import ShaderBackground from "@/components/ui/ShaderBackground";
import { donate } from "@/lib/content/our-story";

// Same build as the Home "How It Works" section, mirrored: lime field with floating glows,
// details on the left, photo on the right (photo is hidden on phones).
export default function Donate() {
  const { badge, title, image, benefits, text, cta } = donate;
  return (
    <section
      id="donate"
      aria-labelledby="donate-title"
      className="relative isolate grid min-h-900 grid-cols-2 overflow-clip bg-lime text-primary-green max-[768px]:min-h-0 max-[768px]:grid-cols-1"
    >
      <ShaderBackground variant="timeline" mirrored />

      <div className="w-[min(75%,calc(660*var(--u)))] self-center justify-self-center py-70 max-tab:w-[84%] max-tab:py-50 max-[768px]:w-[calc(100%-2*var(--gutter))] max-[768px]:py-[var(--section-pad)]">
        <div className="grid gap-24">
          <Badge tone="green">{badge}</Badge>
          <h2 id="donate-title">{title}</h2>
        </div>

        <ul className="my-36 max-mob:my-28">
          {benefits.map((b) => (
            <li key={b.label} className="flex items-center gap-12 border-t border-primary-green/20 py-12 first:border-t-0 first:pt-0 max-mob:flex-col max-mob:items-start max-mob:gap-[16px] pt-[16px]">
              <span className="shrink-0 rounded-sm  md:rounded-4 bg-primary-green px-[8px] md:px-8 py-[6px] md:py-6 font-sans text-[max(10px,calc(11*var(--u)))] font-bold uppercase leading-none text-lime">{b.label}</span>
              <span className="text-primary-green/80">{b.text}</span>
            </li>
          ))}
        </ul>

        <p className="mb-36 text-primary-green/80 max-mob:mb-28">{text}</p>
        <Button href={cta.href} variant="dark">
          {cta.label}
        </Button>
      </div>

      <div className="relative overflow-hidden max-[768px]:hidden">
        <Crop src={image.src} alt={image.alt} frame={[960, 900]} box={[0, -80, 960, 1280]} sizes="(max-width: 680px) 100vw, 50vw" />
      </div>
    </section>
  );
}
