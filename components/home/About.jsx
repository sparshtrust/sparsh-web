import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Crop from "@/components/ui/Crop";
import Icon from "@/components/ui/Icon";
import { about } from "@/lib/content/home";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="rounded-42 bg-primary-white bg-[url('/backgrounds/seed-a.svg')] bg-center text-primary-green [background-size:max(100%,calc(2010*var(--u)))_auto] max-mob:rounded-[22px]"
    >
      <Container className="grid min-h-784 grid-cols-2 grid-rows-[calc(219*var(--u))_auto] items-start gap-x-24 py-[var(--section-pad)] max-tab:grid-rows-[auto_1fr] max-tab:gap-y-20 max-mob:flex max-mob:flex-col max-mob:items-stretch max-mob:gap-20">
        <Badge tone="green" className="[grid-area:1/1] max-mob:[grid-area:auto]">
          {about.badge}
        </Badge>
        <h2 id="about-title" className="[grid-area:1/2] max-mob:[grid-area:auto]">
          {about.title}
        </h2>

        <Link
          href={about.cta.href}
          aria-label="Read Our Story"
          className="group relative isolate mt-160 aspect-[533/333] w-[64.37%] overflow-hidden rounded-[calc(21.12*var(--u))] bg-white [grid-area:1/1/3] max-tab:mt-34 max-tab:w-[86%] max-tab:self-center max-mob:mt-0 max-mob:w-full max-mob:[grid-area:auto]"
        >
          <Crop src="/images/home/about-story.webp" alt="Sparsh Trust volunteers with children" frame={[533, 333]} box={[-3, -25, 540, 383]} sizes="(max-width: 1000px) 90vw, 700px" />
          <Icon src="/icons/play-about.svg" className="pointer-events-none absolute top-1/2 left-1/2 h-auto w-[calc(431.25*var(--u))] max-w-none -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 group-hover:scale-[1.06]" />
        </Link>

        <div className="flex flex-col items-start gap-22 text-justify [grid-area:2/2] max-tab:text-left max-mob:gap-14 max-mob:[grid-area:auto]">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 30)}>{p}</p>
          ))}
          <Button href={about.cta.href} className="mt-20 max-tab:mt-0 focus-visible:outline-primary-green">
            {about.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}