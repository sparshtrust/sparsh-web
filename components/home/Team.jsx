import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import NoiseBackground from "@/components/ui/NoiseBackground";
import { team } from "@/lib/content/home";
import Founder from "./Founder";

// tone="light" (Home): cream with the seed pattern. tone="dark" (Our Story): primary green with grain.
export default function Team({ tone = "light" }) {
  const dark = tone === "dark";
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className={`relative isolate overflow-x-clip ${
        dark
          ? "bg-primary-green text-primary-white"
          : "bg-primary-white bg-[url('/backgrounds/team.svg')] bg-center text-primary-green [background-size:max(100%,calc(2010*var(--u)))_auto]"
      }`}
    >
      {dark && <NoiseBackground />}
      <div className="container-site relative max-tab:grid max-tab:grid-cols-2 max-tab:items-center max-tab:gap-x-26 max-tab:gap-y-36 max-tab:py-[var(--section-pad)] max-mob:grid-cols-1 max-mob:gap-y-30 tab:min-h-1480">
        <div className="flex w-full flex-col items-start gap-16 tab:absolute tab:top-243 tab:left-0 tab:w-[32.38%]">
          <Badge tone={dark ? "lime" : "green"}>{team.badge}</Badge>
          <h2 id="team-title" className="mt-8">
            The Heart
            <br />
            Behind Sparsh
          </h2>
          <p className="w-[min(100%,calc(491*var(--u)))]">{team.intro}</p>
        </div>

        <Founder id="maharshi" />
        <Founder id="rutu" />

        <div className="flex w-full flex-col items-start gap-24 tab:absolute tab:top-984 tab:left-[59.52%] tab:w-[32.38%]">
          {team.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <Button href={team.cta.href} className={dark ? "" : "focus-visible:outline-primary-green"}>
            {team.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
