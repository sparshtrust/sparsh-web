import Link from "next/link";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import ShaderBackground from "../ui/ShaderBackground";
import FooterDirectory from "./FooterDirectory";
import SocialIcon from "../ui/SocialIcon";
import { footerCta, footerLinks } from "@/lib/content/footer";
import { getSiteContact } from "@/sanity/lib/siteContact";
import { getAllInitiatives } from "@/sanity/lib/initiatives";

// Splits the initiatives into 4 columns, filled top to bottom (5 + 5 + 5 + 5 for 20)
const toColumns = (list, n = 4) => {
  const per = Math.ceil(list.length / n);
  return Array.from({ length: n }, (_, i) => list.slice(i * per, (i + 1) * per)).filter((c) => c.length);
};

const item =
  "inline-flex items-center gap-12 text-left transition-colors hover:text-lime";
const arrow = <Icon src="/icons/footer-arrow.svg" className="h-auto w-10 shrink-0 rotate-90" />;

export default async function Footer() {
  const [initiatives, { socialLinks }] = await Promise.all([getAllInitiatives(), getSiteContact()]);
  return (
    <footer
      id="explore"
      className="relative isolate min-h-1709 overflow-clip bg-primary-green pt-92 max-[1120px]:min-h-0 max-[1120px]:pt-[var(--section-pad)] max-[1120px]:pb-[24vw] max-mob:pb-[68vw]"
    >
      <ShaderBackground variant="footer" />
      <Icon
        src="/backgrounds/footer-art.svg"
        className="pointer-events-none absolute bottom-0 left-[calc(50%-839*var(--u))] -z-10 h-auto w-[calc(1831*var(--u))] max-w-none max-[1120px]:left-[3%] max-[1120px]:w-[101%]"
      />

      <Container>
        <FooterDirectory columns={toColumns(initiatives.map(({ title, slug }) => ({ title, slug })))} />

        <div className="mt-183 flex min-h-636 w-[min(100%,calc(636*var(--u)))] flex-col justify-between gap-48 max-[1120px]:mt-54 max-[1120px]:min-h-0">
          <div className="grid gap-24">
            <p className="font-display text-[max(22px,calc(32*var(--u)))] font-normal leading-[1.2] max-[1120px]:font-medium">{footerCta.text}</p>
            <Button href={footerCta.button.href}>{footerCta.button.label}</Button>
          </div>

          <div className="flex items-start justify-between gap-20 font-display text-[max(15px,calc(20*var(--u)))] font-normal leading-[1.1] max-[1120px]:font-medium max-[1120px]:grid max-[1120px]:grid-cols-2 max-[1120px]:gap-x-[14px] max-[1120px]:gap-y-[32px]">
            {footerLinks.map((group, i) => (
              // Phones: the two "Quick Links" columns sit side by side, with "Company" on its own row below
              <div key={i} className={i > 0 && !group.hiddenTitle ? "max-[1120px]:col-span-2" : ""}>
                <h3
                  aria-hidden={group.hiddenTitle || undefined}
                  className={`mb-32 font-sans text-[max(11px,calc(14*var(--u)))] font-extrabold uppercase leading-[1.3] tracking-[1.4px] max-mob:tracking-[0.7px] ${group.hiddenTitle ? "invisible" : ""}`}
                >
                  {group.title}
                </h3>
                <ul className="grid gap-16 max-mob:gap-[14px]">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={item}>
                        {l.label}
                        {arrow}
                      </Link>
                    </li>
                  ))}
                </ul>
                {group.title === "Company" && (
                  <ul className="mt-24 flex gap-12">
                    {socialLinks.map((s) => (
                      <li key={s.key}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Sparsh Trust on ${s.label}`}
                          className="grid size-[max(34px,calc(40*var(--u)))] place-items-center rounded-full border border-primary-white/60 transition-colors hover:border-lime hover:text-lime"
                        >
                          <SocialIcon name={s.key} size={19} strokeWidth={2.6} />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div>
            <Icon src="/rules/copyright.svg" className="h-px w-full max-w-none" />
            <div className="flex flex-wrap items-center justify-between gap-8 pt-16 opacity-75">
              <p className="font-sans text-[max(10px,calc(12*var(--u)))] font-bold uppercase leading-[1.2] tracking-[1.2px]">
                Copyright © 2022 - {new Date().getFullYear()} Sparsh Trust.
              </p>
              <a href="https://www.nextsavy.com/" target="_blank" rel="noopener noreferrer" className="font-sans text-[max(11px,calc(14*var(--u)))] font-semibold capitalize leading-[1.2] text-lime">
                crafted by Nextsavy Technologies
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}