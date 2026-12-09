import Badge from "@/components/ui/Badge";
import Crop from "@/components/ui/Crop";
import Icon from "@/components/ui/Icon";
import ShaderBackground from "@/components/ui/ShaderBackground";
import { donation } from "@/lib/content/home";

export default function Donation() {
  return (
    <section
      id="donate"
      aria-labelledby="donation-title"
      className="relative isolate grid min-h-900 grid-cols-2 overflow-clip bg-primary-green max-[768px]:min-h-0 max-[768px]:grid-cols-1"
    >
      <ShaderBackground variant="donation" />

      <div className="w-[min(75%,calc(604*var(--u)))] self-center justify-self-center py-70 max-tab:w-[84%] max-tab:py-50 max-[768px]:w-[calc(100%-2*var(--gutter))] max-[768px]:py-[var(--section-pad)]">
        <div className="grid gap-24">
          <Badge>{donation.badge}</Badge>
          <h2 id="donation-title">{donation.title}</h2>
          <p>{donation.text}</p>
        </div>
        <ul className="mt-92 grid gap-24 max-tab:mt-36">
          {donation.benefits.map((b, i) => (
            <li key={b.title} className="grid gap-12">
              {i > 0 && <Icon src="/rules/benefits.svg" className="mb-12 h-px w-full max-w-none" />}
              <h3 className="text-[max(15px,calc(18*var(--u)))] font-sans font-bold leading-[1.4] tracking-[-0.5px] text-lime">{b.title}</h3>
              <p>{b.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative overflow-hidden max-[768px]:order-first max-[768px]:aspect-[4/3]">
        <Crop src="/images/home/children-together.webp" alt="Four smiling girls with a Sparsh volunteer beside a stream" frame={[960, 900]} box={[0, -45, 960, 945]} sizes="(max-width: 680px) 150vw, 75vw" quality={90} />
      </div>
    </section>
  );
}