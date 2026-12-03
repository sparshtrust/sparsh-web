import Link from "next/link";
import { Fragment } from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import ShaderBackground from "../ui/ShaderBackground";
import { directory, footerCta, footerLinks, slugify } from "@/lib/content/footer";

const item =
  "inline-flex items-center gap-12 text-left transition-colors hover:text-lime";
const arrow = <Icon src="/icons/footer-arrow.svg" className="h-auto w-10 shrink-0 rotate-90" />;

export default function Footer() {
  return (
    <footer
      id="explore"
      className="relative isolate min-h-1709 overflow-clip bg-primary-green pt-92 max-mob:min-h-0 max-mob:pt-[var(--section-pad)] max-mob:pb-[68vw]"
    >
      <ShaderBackground variant="footer" />
      <Icon
        src="/backgrounds/footer-art.svg"
        className="pointer-events-none absolute bottom-0 left-[calc(50%-839*var(--u))] -z-10 h-auto w-[calc(1831*var(--u))] max-w-none max-mob:left-[3%] max-mob:w-[101%]"
      />

      <Container>
        <h2 className="text-lime">Explore Initiatives</h2>

        <nav
          aria-label="Initiatives"
          className="mt-48 flex items-start justify-between font-display text-[max(15px,calc(20*var(--u)))] font-medium leading-[1.1] max-tab:gap-18 max-mob:mt-24 max-mob:grid max-mob:grid-cols-2 max-mob:gap-x-14 max-mob:gap-y-22"
        >
          {directory.map((col, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <div aria-hidden="true" className="relative h-206 min-w-24 flex-1 max-tab:hidden">
                  <Icon src="/rules/directory.svg" className="absolute top-1/2 left-1/2 h-auto w-206 max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90" />
                </div>
              )}
              <ul className="grid gap-24 max-mob:gap-12">
                {col.map((title) => (
                  <li key={title}>
                    <Link href={`/initiatives/${slugify(title)}`} className={item}>
                      {title}
                      {arrow}
                    </Link>
                  </li>
                ))}
              </ul>
            </Fragment>
          ))}
        </nav>

        <div className="mt-183 flex min-h-636 w-[min(100%,calc(636*var(--u)))] flex-col justify-between gap-48 max-mob:mt-54 max-mob:min-h-0">
          <div className="grid gap-24">
            <p className="font-display text-[max(22px,calc(32*var(--u)))] font-medium leading-[1.2]">{footerCta.text}</p>
            <Button href={footerCta.button.href}>{footerCta.button.label}</Button>
          </div>

          <div className="flex items-start justify-between gap-20 font-display text-[max(15px,calc(20*var(--u)))] font-medium leading-[1.1] max-mob:gap-10">
            {footerLinks.map((group, i) => (
              <div key={i}>
                <h3
                  aria-hidden={group.hiddenTitle || undefined}
                  className={`mb-32 font-sans text-[max(11px,calc(14*var(--u)))] font-extrabold uppercase leading-[1.3] tracking-[1.4px] max-mob:tracking-[0.7px] ${group.hiddenTitle ? "invisible" : ""}`}
                >
                  {group.title}
                </h3>
                <ul className="grid gap-16">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={item}>
                        {l.label}
                        {arrow}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <Icon src="/rules/copyright.svg" className="h-px w-full max-w-none" />
            <div className="flex flex-wrap items-center justify-between gap-8 pt-16 opacity-75">
              <p className="font-sans text-[max(10px,calc(12*var(--u)))] font-bold uppercase leading-[1.2] tracking-[1.2px]">
                Copyright © 2022 - {new Date().getFullYear()} Sparsh Trust.
              </p>
              <p className="font-sans text-[max(11px,calc(14*var(--u)))] font-semibold capitalize leading-[1.2] text-lime">
                crafted by Nextsavy Technologies
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}