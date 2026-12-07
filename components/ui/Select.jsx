"use client";

import { useEffect, useId, useRef, useState } from "react";

/** Custom dropdown (replaces the browser's native <select>). Posts its value through a hidden input named `name`.
 *  Keyboard: Enter / Space / Arrow keys open it, Arrow keys move, Enter picks, Esc closes. */
export default function Select({ name, options, placeholder = "Select", value, onChange, invalid = false, className = "" }) {
  const id = useId();
  const root = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!open) return;
    const away = (e) => !root.current?.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const pick = (i) => {
    onChange(options[i]);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const d = e.key === "ArrowDown" ? 1 : -1;
      if (!open) {
        setOpen(true);
        return setActive(Math.max(0, options.indexOf(value)));
      }
      setActive((a) => (a + d + options.length) % options.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open && active >= 0) pick(active);
      else {
        setOpen(true);
        setActive(Math.max(0, options.indexOf(value)));
      }
    }
  };

  return (
    <div ref={root} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-list`}
        aria-invalid={invalid || undefined}
        onClick={() => {
          setOpen((o) => !o);
          setActive(Math.max(0, options.indexOf(value)));
        }}
        onKeyDown={onKeyDown}
        className={`flex w-full items-center justify-between gap-8 text-left ${invalid ? "outline-2 outline-offset-0 outline-red-400" : ""} ${className}`}
      >
        <span className={value ? "" : "text-primary-green/45"}>{value || placeholder}</span>
        <svg aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="m1 1 4 4 4-4" />
        </svg>
      </button>
      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute top-[calc(100%+4px)] right-0 left-0 z-20 overflow-hidden rounded-[6px] bg-primary-white p-4 text-primary-green shadow-[0_8px_24px_#0004]"
        >
          {options.map((o, i) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              onPointerEnter={() => setActive(i)}
              onClick={() => pick(i)}
              className={`cursor-pointer rounded-[4px] px-12 py-8 text-[max(14px,calc(16*var(--u)))] max-mob:text-[16px] ${i === active ? "bg-lime/40" : ""} ${o === value ? "font-semibold" : ""}`}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
