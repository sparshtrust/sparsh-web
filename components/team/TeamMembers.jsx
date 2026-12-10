import Badge from "@/components/ui/Badge";
import Crop from "@/components/ui/Crop";
import Icon from "@/components/ui/Icon";
import NoiseBackground from "@/components/ui/NoiseBackground";
import { members, teamIntro } from "@/lib/content/team";

const FRAME = [485.862, 500.152];

// Dark section: heading, then four rows (portrait card tilted ±2°, name + role + rule + bio), alternating sides.
export default function TeamMembers() {
  return (
    <section id="team" aria-labelledby="members-title" className="relative isolate pt-[calc(92*var(--u))] max-mob:pt-[72px]">
      <NoiseBackground />
      <div className="container-site flex flex-col items-center gap-24 text-center max-mob:items-start max-mob:gap-[20px] max-mob:text-left">
        <Badge tone="white">{teamIntro.badge}</Badge>
        <h2 id="members-title">{teamIntro.title}</h2>
      </div>

      <div className="mx-auto mt-[calc(91*var(--u))] grid w-[min(78%,calc(1170*var(--u)))] gap-[calc(92*var(--u))] max-tab:w-[min(78%,880px)] max-mob:mt-[48px] max-mob:w-[calc(100%-2*var(--gutter))] max-mob:gap-[60px]">
        {members.map((m, i) => {
          const flip = i % 2 === 1;
          const [x, y, w, h, turn] = m.crop;
          const box = [x, y, w, h];
          const transform = turn === undefined ? undefined : `rotate(${turn}deg) scaleY(-1)`;
          return (
            <article
              key={m.name}
              className={`grid items-center gap-x-[calc(120*var(--u))] max-tab:gap-x-30 max-mob:grid-cols-1 max-mob:gap-y-[32px] ${flip ? "grid-cols-[544fr_503fr]" : "grid-cols-[503fr_544fr]"}`}
            >
              <div className={`grid aspect-[503/516.8] place-items-center max-mob:aspect-auto max-mob:w-full ${flip ? "order-2" : ""} max-mob:order-2`}>
                <div
                  className={`relative isolate aspect-[485.862/500.152] w-[96.589%] overflow-clip rounded-[calc(21.435*var(--u))] border-[max(1px,calc(1.786*var(--u)))] border-white bg-lime shadow-[0_0_50px_5px_#0003] max-mob:w-full ${flip ? "rotate-2" : "-rotate-2"} max-mob:rotate-0`}
                >
                  <Crop src={m.photo} frame={FRAME} box={box} transform={transform} quality={90} sizes="(max-width: 680px) 90vw, 640px" />
                  <span aria-hidden="true" className="absolute -top-[0.394%] -left-[0.815%] h-[66.13%] w-[101.099%] bg-gradient-to-b from-primary-green to-transparent" />
                  <Crop src={m.cutout} alt={m.name} frame={FRAME} box={box} transform={transform} spinner={false} quality={90} sizes="(max-width: 680px) 90vw, 640px" />
                </div>
              </div>

              <div className={`grid gap-[max(14px,calc(24*var(--u)))] max-mob:gap-[24px] ${flip ? "order-1" : ""} max-mob:order-1`}>
                <div className="grid gap-[max(6px,calc(8*var(--u)))] max-mob:gap-[2px]">
                  <h3 className="text-h2 leading-[1.1] text-lime">{m.name}</h3>
                  <p className="font-display text-[max(16px,calc(20*var(--u)))] font-semibold leading-[1.1]">{m.role}</p>
                </div>
                <Icon src="/rules/team-rule.svg" className="h-[2px] w-full max-w-none" />
                <p className="max-w-[calc(491*var(--u))] whitespace-pre-line text-justify text-[max(15px,calc(18*var(--u)))] max-tab:max-w-none max-mob:text-left max-mob:text-[18px]">{m.bio}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
