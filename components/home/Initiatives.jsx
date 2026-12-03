import Button from "@/components/ui/Button";
import SectionIntro from "@/components/ui/SectionIntro";
import { initiativesIntro } from "@/lib/content/home";
import { initiatives } from "@/lib/content/initiatives";
import InitiativesCarousel from "./InitiativesCarousel";

export default function Initiatives() {
  const { badge, title, text, cta } = initiativesIntro;
  return (
    <section
      id="initiatives"
      aria-labelledby="initiatives-title"
      className="overflow-clip bg-primary-green bg-[url('/backgrounds/initiatives.svg')] bg-center py-[var(--section-pad)] [background-size:max(100%,calc(2046*var(--u)))_auto]"
    >
      <SectionIntro badge={badge} title={title} titleId="initiatives-title" text={text}>
        <Button href={cta.href}>{cta.label}</Button>
      </SectionIntro>
      <InitiativesCarousel items={initiatives} />
    </section>
  );
}