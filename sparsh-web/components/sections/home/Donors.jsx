import Button from "@/components/ui/Button";
import SectionIntro from "@/components/ui/SectionIntro";
import { donors } from "@/lib/content/home";
import DonorMarquee from "./DonorMarquee";

export default function Donors() {
  const { badge, title, text, cta, logos, rowTwoOrder } = donors;
  return (
    <section
      id="donors"
      aria-labelledby="donors-title"
      className="min-h-1043 overflow-clip bg-primary-white bg-[url('/backgrounds/donors.svg')] bg-center py-[var(--section-pad)] text-primary-green [background-size:max(100%,calc(2010*var(--u)))_auto] max-mob:min-h-0"
    >
      <SectionIntro
        tone="green"
        badge={badge}
        title={title}
        titleId="donors-title"
        text={text}
        gap="gap-16"
        titleWidth="max-w-1112 max-tab:max-w-[min(100%,650px)]"
        textWidth="max-w-1112 max-tab:max-w-[min(100%,650px)]"
        className="[&>p:first-child]:mb-8"
      >
        <Button href={cta.href} className="mt-8 focus-visible:outline-primary-green">
          {cta.label}
        </Button>
      </SectionIntro>

      <DonorMarquee rowOne={logos} rowTwo={rowTwoOrder.map((i) => logos[i])} />
    </section>
  );
}
