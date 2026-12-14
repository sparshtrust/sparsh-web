"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import { contactHref, navLinks } from "@/lib/navigation";

const linkHover = "hover:underline hover:underline-offset-4";
const mobItem = "max-mob:flex max-mob:min-h-[54px] max-mob:items-center max-mob:justify-between max-mob:px-[14px]";
const mobRow = "max-mob:border-b max-mob:border-primary-green/10";
const bar = "absolute left-[11px] h-[2px] w-[22px] rounded-full bg-primary-green transition-[translate,rotate,opacity] duration-300 ease-out motion-reduce:transition-none";
// Phone menu motion: a soft drawer curve, used by the panel and by the About sub-menu inside it
const drawer = "max-mob:duration-500 max-mob:ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

/** Floating cream nav bar. Place inside each page's hero. */
export default function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [menu, setMenu] = useState(false);
  const [about, setAbout] = useState(false);
  const navRef = useRef(null);
  const aboutRef = useRef(null);
  const aboutBtn = useRef(null);
  const menuBtn = useRef(null);

  const close = () => {
    setAbout(false);
    setMenu(false);
  };

  // The logo always lands at the very top of the home page. Already on it: Link would do nothing, so scroll up ourselves
  // (and drop any #section from the address).
  // Every menu link does the same: clicking the page you are already on scrolls to its top (Link alone would do nothing).
  const goTo = (href) => (e) => {
    close();
    if (pathname !== href) return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", href);
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!about && !menu) return;
    const outside = (e) => {
      if (!navRef.current?.contains(e.target)) close();
      // Not in the open phone menu: collapsing the sub-menu there would move the links under the finger mid-tap
      else if (!menu && !aboutRef.current?.contains(e.target)) setAbout(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [about, menu]);

  const onKeyDown = (e) => {
    if (e.key !== "Escape") return;
    if (about) {
      setAbout(false);
      aboutBtn.current?.focus();
    } else if (menu) {
      setMenu(false);
      menuBtn.current?.focus();
    }
  };

  return (
    // Fixed to the top of the viewport on every page. The wrapper ignores pointer events so only the bar itself is clickable.
    <div className="pointer-events-none fixed inset-x-0 top-24 z-50 max-mob:top-16">
    <Container
      as="header"
      ref={navRef}
      onKeyDown={onKeyDown}
      className="pointer-events-auto relative flex min-h-72 items-center justify-between rounded-12 bg-primary-white py-0 pr-24 pl-28 text-primary-green shadow-[0_4px_30px_rgba(0,28,23,0.18)] max-mob:min-h-[56px] max-mob:rounded-10 max-mob:px-[14px]"
    >
      <Link href="/" aria-label="Sparsh Trust home" onClick={goTo("/")} className="flex shrink-0 items-center gap-8">
        <Icon src="/icons/logo-mark.svg" className="h-auto w-[calc(36.755*var(--u))]" />
        <Icon src="/icons/logo-wordmark.svg" className="h-auto w-[calc(86.245*var(--u))]" />
      </Link>

      {/* Phone menu button: three lines that turn into a cross */}
      <button
        type="button"
        ref={menuBtn}
        aria-label={menu ? "Close menu" : "Open menu"}
        aria-expanded={menu}
        aria-controls="primary-navigation"
        onClick={() => {
          if (!menu) setAbout(false); // reopen tidy; on closing, the panel slides away as it is
          setMenu(!menu);
        }}
        className="relative -mr-[8px] hidden size-[44px] max-mob:block"
      >
        <span className={`${bar} top-[14px] ${menu ? "translate-y-[7px] rotate-45" : ""}`} />
        <span className={`${bar} top-[21px] ${menu ? "opacity-0" : ""}`} />
        <span className={`${bar} top-[28px] ${menu ? "-translate-y-[7px] -rotate-45" : ""}`} />
      </button>

      {/* On phones this clips the panel, so it slides out from behind the bar. On larger screens it has no box. */}
      <div className="mob:contents max-mob:pointer-events-none max-mob:absolute max-mob:-inset-x-[20px] max-mob:top-[calc(100%-12px)] max-mob:-z-10 max-mob:overflow-hidden max-mob:px-[20px] max-mob:pb-[40px]">
        <nav
          id="primary-navigation"
          aria-label="Primary"
          data-lenis-prevent={menu ? "" : undefined}
          className={`flex items-center gap-42 font-display text-nav font-medium leading-none max-mob:mt-[20px] max-mob:max-h-[calc(100svh-100px)] max-mob:flex-col max-mob:items-stretch max-mob:gap-0 max-mob:overflow-y-auto max-mob:rounded-[14px] max-mob:bg-primary-white max-mob:p-[8px] max-mob:text-[18px] max-mob:shadow-[0_10px_30px_#001c1750] max-mob:transition-[translate,visibility] max-mob:*:shrink-0 ${drawer} ${menu ? "max-mob:pointer-events-auto" : "max-mob:invisible max-mob:-translate-y-[calc(100%+20px)]"}`}
        >
          {navLinks.map((item) =>
            item.children ? (
              <div key={item.label} ref={aboutRef} className={`relative ${mobRow}`}>
                <button
                  type="button"
                  ref={aboutBtn}
                  aria-expanded={about}
                  aria-controls="about-navigation"
                  onClick={() => setAbout(!about)}
                  className={`flex items-center gap-[6px] max-mob:w-full ${linkHover} ${mobItem}`}
                >
                  {item.label}
                  <span className={`grid place-items-center max-mob:size-[30px] max-mob:rounded-full max-mob:transition-colors ${about ? "max-mob:bg-lime" : "max-mob:bg-primary-green/10"}`}>
                    <Icon src="/icons/chevron-down.svg" className={`h-auto w-[6px] transition-transform duration-300 ${about ? "-rotate-90" : "rotate-90"}`} />
                  </span>
                </button>
                {/* Larger screens: a dropdown. Phones: a drawer that grows from zero height. */}
                <div
                  id="about-navigation"
                  className={`mob:absolute mob:top-[calc(100%+22px)] mob:-left-18 mob:min-w-145 mob:rounded-10 mob:border mob:border-primary-green/20 mob:bg-primary-white mob:p-8 mob:shadow-[0_6px_25px_#001c1740] max-mob:grid max-mob:transition-[grid-template-rows,visibility] ${drawer} ${about ? "max-mob:grid-rows-[1fr]" : "mob:hidden max-mob:invisible max-mob:grid-rows-[0fr]"}`}
                >
                  <div className="mob:contents max-mob:min-h-0 max-mob:overflow-hidden">
                    <div className="mob:contents max-mob:mb-[10px] max-mob:rounded-[10px] max-mob:bg-primary-green max-mob:px-[6px] max-mob:py-[4px] max-mob:text-[16px] max-mob:text-primary-white">
                      {item.children.map((c, i) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={goTo(c.href)}
                          style={{ transitionDelay: about ? `${100 + i * 60}ms` : "0ms" }}
                          className={`block p-10 max-mob:flex max-mob:min-h-[48px] max-mob:items-center max-mob:justify-between max-mob:px-[12px] max-mob:not-first:border-t max-mob:not-first:border-primary-white/12 max-mob:transition-[opacity,translate] max-mob:duration-300 motion-reduce:transition-none ${about ? "" : "max-mob:-translate-y-[8px] max-mob:opacity-0"} ${linkHover}`}
                        >
                          {c.label}
                          <Icon src="/icons/footer-arrow.svg" className="h-auto w-[10px] rotate-90 mob:hidden" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} onClick={goTo(item.href)} className={`${linkHover} ${mobItem} ${mobRow}`}>
                {item.label}
              </Link>
            ),
          )}
          <Button
            href={contactHref}
            onClick={goTo(contactHref)}
            className="h-48 min-h-[34px] min-w-151 mob:justify-between focus-visible:outline-primary-green max-mob:mt-[10px] max-mob:h-[50px]"
          >
            Contact
          </Button>
        </nav>
      </div>
    </Container>
    </div>
  );
}