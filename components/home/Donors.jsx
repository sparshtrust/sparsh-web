import Button from "@/components/ui/Button";
import SectionIntro from "@/components/ui/SectionIntro";
import { donors } from "@/lib/content/home";
import { getDonors } from "@/sanity/lib/donors";
import DonorMarquee from "./DonorMarquee";

// Logos for the two marquee rows. A short list is repeated so one set always spans the screen; row two runs the same
// logos in a different order (rotated by half, reversed).
function marqueeRows(items) {
  const logos = items.filter((d) => d.logo);
  if (!logos.length) return [[], []];
  const set = Array.from({ length: Math.max(logos.length, 12) }, (_, i) => logos[i % logos.length]);
  const half = Math.floor(set.length / 2);
  return [set, [...set.slice(half), ...set.slice(0, half)].reverse()];
}

export default async function Donors() {
  const { badge, title, text, cta } = donors;
  const [rowOne, rowTwo] = marqueeRows(await getDonors());
  return (
    <section
      id="donors"
      aria-labelledby="donors-title"
      className="min-h-1043 overflow-clip bg-primary-white bg-[url('/backgrounds/paper-tile.png')] bg-[length:512px_512px] py-[var(--section-pad)] text-primary-green max-mob:min-h-0"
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

      <DonorMarquee rowOne={rowOne} rowTwo={rowTwo} />
    </section>
  );
}
