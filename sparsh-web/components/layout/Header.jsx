"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import { contactHref, navLinks } from "@/lib/navigation";

const linkHover = "hover:underline hover:underline-offset-4";
const mobItem = "max-mob:flex max-mob:min-h-[44px] max-mob:items-center max-mob:px-[12px]";

/** Floating cream nav bar. Place inside each page's hero. */
export default function Header() {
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

  useEffect(() => {
    if (!about && !menu) return;
    const outside = (e) => {
      if (!navRef.current?.contains(e.target)) close();
      else if (!aboutRef.current?.contains(e.target)) setAbout(false);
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
      <Link href="/" aria-label="Sparsh Trust home" onClick={close} className="flex shrink-0 items-center gap-8">
        <Icon src="/icons/logo-mark.svg" className="h-auto w-[calc(36.755*var(--u))]" />
        <Icon src="/icons/logo-wordmark.svg" className="h-auto w-[calc(86.245*var(--u))]" />
      </Link>

      <button
        type="button"
        ref={menuBtn}
        aria-expanded={menu}
        aria-controls="primary-navigation"
        onClick={() => setMenu(!menu)}
        className="hidden min-h-[44px] items-center gap-[10px] text-[16px] leading-none max-mob:flex"
      >
        {menu ? "Close" : "Menu"}
        <Icon src="/icons/chevron-down.svg" className={`h-auto w-[6px] transition-transform ${menu ? "-rotate-90" : "rotate-90"}`} />
      </button>

      <nav
        id="primary-navigation"
        aria-label="Primary"
        className={`flex items-center gap-42 font-display text-nav font-medium leading-none max-mob:absolute max-mob:inset-x-0 max-mob:top-[calc(100%+8px)] max-mob:flex-col max-mob:items-stretch max-mob:gap-2 max-mob:rounded-10 max-mob:bg-primary-white max-mob:p-[12px] max-mob:shadow-[0_6px_25px_#001c1740] ${menu ? "max-mob:flex" : "max-mob:hidden"}`}
      >
        {navLinks.map((item) =>
          item.children ? (
            <div key={item.label} ref={aboutRef} className="relative">
              <button
                type="button"
                ref={aboutBtn}
                aria-expanded={about}
                aria-controls="about-navigation"
                onClick={() => setAbout(!about)}
                className={`flex items-center gap-[6px] ${linkHover} ${mobItem}`}
              >
                {item.label}
                <Icon src="/icons/chevron-down.svg" className={`h-auto w-[6px] transition-transform ${about ? "-rotate-90" : "rotate-90"}`} />
              </button>
              <div
                id="about-navigation"
                hidden={!about}
                className="absolute top-[calc(100%+22px)] -left-18 min-w-145 rounded-10 border border-primary-green/20 bg-primary-white p-8 shadow-[0_6px_25px_#001c1740] max-mob:static max-mob:mx-[12px] max-mob:bg-white/25 max-mob:shadow-none"
              >
                {item.children.map((c) => (
                  <Link key={c.href} href={c.href} onClick={close} className={`block p-10 ${linkHover}`}>
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Link key={item.href} href={item.href} onClick={close} className={`${linkHover} ${mobItem}`}>
              {item.label}
            </Link>
          ),
        )}
        <Button
          href={contactHref}
          onClick={close}
          className="h-48 min-h-[34px] min-w-151 max-mob:min-h-[44px] justify-between focus-visible:outline-primary-green"
        >
          Contact
        </Button>
      </nav>
    </Container>
    </div>
  );
}