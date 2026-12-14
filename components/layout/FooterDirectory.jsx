"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import Icon from "../ui/Icon";

const item = "inline-flex items-center gap-12 text-left transition-colors hover:text-lime";

/** Footer "Explore Initiatives" directory: columns on larger screens, an accordion on phones.
 *  `columns` = up to 4 lists of { title, slug } (from Sanity, in the listing's order). */
export default function FooterDirectory({ columns }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <h2 className="text-lime">
        <span className="max-mob:hidden">Explore Initiatives</span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="footer-initiatives"
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-[12px] border-b border-primary-white/20 pb-[16px] text-left font-semibold mob:hidden"
        >
          Explore Initiatives
          <svg viewBox="0 0 16 10" aria-hidden="true" className={`w-[18px] shrink-0 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
            <path d="M1.5 1.5 8 8l6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h2>

      <div
        id="footer-initiatives"
        className={`max-mob:grid max-mob:transition-[grid-template-rows,visibility] max-mob:duration-500 max-mob:ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "max-mob:grid-rows-[1fr]" : "max-mob:invisible max-mob:grid-rows-[0fr]"}`}
      >
        <div className="max-mob:min-h-0 max-mob:overflow-hidden">
          <nav
            aria-label="Initiatives"
            className="mt-48 flex items-start justify-between font-sans text-[max(15px,calc(20*var(--u)))] font-normal leading-[1.1] max-tab:font-medium max-tab:gap-18 max-mob:mt-0 max-mob:flex-col max-mob:gap-[16px] max-mob:pt-[20px] max-mob:pb-[4px]"
          >
            {columns.map((col, i) => (
              <Fragment key={i}>
                {i > 0 && (
                  <div aria-hidden="true" className="relative h-206 min-w-24 flex-1 max-tab:hidden">
                    <Icon src="/rules/directory.svg" className="absolute top-1/2 left-1/2 h-auto w-206 max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90" />
                  </div>
                )}
                <ul className="grid gap-24 max-mob:gap-[16px]">
                  {col.map((initiative) => (
                    <li key={initiative.slug}>
                      <Link href={`/our-initiatives/${initiative.slug}`} className={item}>
                        {initiative.title}
                        <Icon src="/icons/footer-arrow.svg" className="h-auto w-10 shrink-0 rotate-90" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
