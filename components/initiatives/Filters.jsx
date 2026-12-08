"use client";

import { useEffect, useId, useRef, useState } from "react";

const heading = "font-display text-[max(11px,calc(14*var(--u)))] font-semibold uppercase leading-[1.1] tracking-[0.02em] text-primary-green";

// Every option shows its count: green when chosen, grey otherwise (colours ease between the two)
const Count = ({ n, active }) => (
  <span
    className={`inline-grid min-w-[max(22px,calc(28*var(--u)))] place-items-center rounded-full px-[max(6px,calc(8*var(--u)))] py-[2px] font-sans text-[max(10px,calc(12*var(--u)))] font-semibold leading-[1.4] tabular-nums transition-colors duration-300 ease-out ${active ? "bg-primary-green text-primary-white" : "bg-[#E4E0DA] text-primary-green/60"}`}
  >
    {n}
  </span>
);

/**
 * Desktop filter: a single-choice radio list. Every option shows its count; the chosen one's is green.
 * `options` = [{ value, label, count }].
 */
export function RadioFilter({ title, name, options, value, onChange }) {
  return (
    <fieldset className="grid">
      <legend className={`${heading} mb-[max(12px,calc(20*var(--u)))]`}>{title}</legend>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <label
            key={o.value}
            className={`group flex cursor-pointer items-center gap-[max(8px,calc(12*var(--u)))] py-[max(9px,calc(12*var(--u)))] font-display text-[max(14px,calc(18*var(--u)))] font-medium leading-[1.2] text-primary-green ${i < options.length - 1 ? "border-b border-primary-green/15" : ""}`}
          >
            <input type="radio" name={name} value={o.value} checked={on} onChange={() => onChange(o.value)} className="peer sr-only" />
            {/* Drawn as SVG: CSS borders on a fractional-px box round unevenly (ovals, off-centre dot); SVG always stays a true circle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 18 18"
              className="block size-[max(14px,calc(18*var(--u)))] shrink-0 overflow-visible rounded-full text-primary-green peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-green"
            >
              <circle cx="9" cy="9" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle
                cx="9"
                cy="9"
                r="5"
                fill="currentColor"
                className={`origin-center transition-[scale,opacity] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] [transform-box:fill-box] ${on ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
              />
            </svg>
            <span className="transition-opacity duration-200 group-hover:opacity-75">{o.label}</span>
            <Count n={o.count} active={on} />
          </label>
        );
      })}
    </fieldset>
  );
}

/**
 * Tablet / phone filter: a pill button that opens a list with a tick on the chosen option and every option's count.
 * Keyboard: Enter / Space / arrows open it, arrows move, Enter picks, Esc closes.
 * `align="right"` opens the list from the right edge, so the right-hand filter never runs off a narrow screen.
 */
export function DropdownFilter({ title, options, value, onChange, align = "left" }) {
  const id = useId();
  const root = useRef(null);
  const button = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const current = options.find((o) => o.value === value) || options[0];
  const index = options.indexOf(current);

  useEffect(() => {
    if (!open) return;
    const away = (e) => !root.current?.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const show = () => {
    setActive(index);
    setOpen(true);
  };
  const pick = (i) => {
    onChange(options[i].value);
    setOpen(false);
    button.current?.focus();
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "Tab") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return show();
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) pick(active);
      else show();
    }
  };

  return (
    <div ref={root} className="relative grid min-w-0 gap-[10px]">
      <span id={`${id}-label`} className={heading}>{title}</span>
      <button
        ref={button}
        type="button"
        role="combobox"
        aria-labelledby={`${id}-label ${id}-value`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`flex min-h-[48px] w-full min-w-0 items-center justify-between gap-8 rounded-full border bg-[#FBF6F1] px-[18px] text-left font-display text-[15px] max-[380px]:px-[14px] max-[380px]:text-[14px] font-medium text-primary-green transition-colors focus-visible:outline-primary-green ${open ? "border-primary-green" : "border-primary-green/30"}`}
      >
        <span id={`${id}-value`} className="truncate">{current.label}</span>
        <svg aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} width="11" height="7" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m1 1 4 4 4-4" />
        </svg>
      </button>
      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className={`absolute top-[calc(100%+6px)] z-30 grid origin-top animate-[dropdown-in_180ms_ease-out] motion-reduce:animate-none w-max min-w-full max-w-[calc(100vw-2*var(--gutter))] gap-[2px] ${align === "right" ? "right-0" : "left-0"} rounded-[14px] border border-primary-green/10 bg-[#FBF6F1] p-[6px] text-primary-green shadow-[0_10px_30px_#06392a26]`}
        >
          {options.map((o, i) => {
            const on = o.value === current.value;
            return (
              <li
                key={o.value}
                id={`${id}-${i}`}
                role="option"
                aria-selected={on}
                onPointerEnter={() => setActive(i)}
                onClick={() => pick(i)}
                className={`flex cursor-pointer items-center gap-[10px] rounded-[10px] px-[10px] py-[10px] font-sans text-[14px] transition-colors duration-200 ${on || i === active ? "bg-[#EFE5DA]" : ""} ${on ? "font-semibold" : ""}`}
              >
                <svg aria-hidden="true" className={`shrink-0 ${on ? "" : "invisible"}`} width="13" height="10" viewBox="0 0 13 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1.5 5.2 4.8 8.5 11.5 1.5" />
                </svg>
                <span className="flex-1">{o.label}</span>
                <Count n={o.count} active={on} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
