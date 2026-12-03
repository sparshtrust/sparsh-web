import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { about } from "@/lib/content/home";
import { getHomeVideo } from "@/sanity/lib/homeVideo";
import AboutVideo from "./AboutVideo";

export default async function About() {
  const video = await getHomeVideo();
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

        <AboutVideo
          {...video}
          className="group relative isolate mt-160 block aspect-[533/333] w-[64.37%] overflow-hidden rounded-[calc(21.12*var(--u))] bg-white [grid-area:1/1/3] max-tab:mt-34 max-tab:w-[86%] max-tab:self-center max-mob:mt-0 max-mob:w-full max-mob:[grid-area:auto]"
        />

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