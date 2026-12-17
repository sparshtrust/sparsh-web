"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import Icon from "@/components/ui/Icon";
import { PROJECT_STATUSES, PROJECT_TYPES } from "@/lib/initiative-options";
import { DropdownFilter, RadioFilter } from "./Filters";
import ProjectCard, { ProjectCardSkeleton } from "./ProjectCard";

export const PAGE_SIZE = 9;
const ALL = "all";

const matches = (item, type, status) => (type === ALL || item.projectType === type) && (status === ALL || item.status === status);

/** Writes the filters into the address (?type=&status=) without a navigation, so a filtered view can be shared or reloaded. */
function syncUrl(type, status) {
  const params = new URLSearchParams(window.location.search);
  type === ALL ? params.delete("type") : params.set("type", type);
  status === ALL ? params.delete("status") : params.set("status", status);
  const qs = params.toString();
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
}

/** "Clear All": clears both filters. Inactive while nothing is filtered. */
function ClearAll({ active, onReset, className = "" }) {
  return (
    <button
      type="button"
      onClick={onReset}
      disabled={!active}
      aria-label="Clear all filters and show all projects"
      className={`font-display font-normal text-primary-green underline underline-offset-4 transition-opacity hover:no-underline focus-visible:outline-primary-green disabled:cursor-default disabled:no-underline disabled:opacity-40 ${className}`}
    >
      Clear All
    </button>
  );
}

/** "Filter" title with "Clear All" at the right and a thin rule under both (desktop panel and the phone / tablet bar). */
function FilterHeader({ active, onReset, className = "" }) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between pb-[max(12px,calc(16*var(--u)))]">
        <p className="font-display text-[max(16px,calc(20*var(--u)))] font-medium leading-none max-tab:text-[18px]">Filter</p>
        <ClearAll active={active} onReset={onReset} className="text-[max(15px,calc(16*var(--u)))] max-tab:text-[16px]" />
      </div>
      {/* Same hand-drawn rule as under each FAQ question */}
      <Icon src="/rules/faq.svg" className="h-px w-full max-w-none" />
    </div>
  );
}

/**
 * Initiatives listing: filters on the left (dropdowns on tablet / phone) and a card grid.
 * All initiatives arrive with the page (small JSON), so filters and counts are instant; cards are shown
 * 9 at a time, and the next 9 appear as the visitor nears the end of the grid. Each card shimmers until its photo loads.
 */
export default function InitiativesExplorer({ items }) {
  const [type, setType] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const section = useRef(null);
  const sentinel = useRef(null);
  const lenis = useLenis();

  // ?type=animal-welfare&status=ongoing opens the listing already filtered. Read here in the browser (unknown values fall back to "all"),
  // so the page itself stays static: cacheable, and eligible for the browser's instant back/forward cache.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pick = (value, list) => (list.some((o) => o.value === value) ? value : ALL);
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from the address bar (an external source) after hydration */
    setType(pick(params.get("type"), PROJECT_TYPES));
    setStatus(pick(params.get("status"), PROJECT_STATUSES));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const results = useMemo(() => items.filter((i) => matches(i, type, status)), [items, type, status]);
  const shown = results.slice(0, visible);
  const more = visible < results.length;

  // Counts follow the other filter: e.g. "Ongoing 13" = ongoing projects of the chosen type
  const typeOptions = [{ value: ALL, label: "All Projects" }, ...PROJECT_TYPES.map((t) => ({ value: t.value, label: t.title }))].map((o) => ({
    ...o,
    count: items.filter((i) => matches(i, o.value, status)).length,
  }));
  const statusOptions = [{ value: ALL, label: "All Projects" }, ...PROJECT_STATUSES.map((s) => ({ value: s.value, label: s.title }))].map((o) => ({
    ...o,
    count: items.filter((i) => matches(i, type, o.value)).length,
  }));

  const change = (nextType, nextStatus) => {
    setType(nextType);
    setStatus(nextStatus);
    setVisible(PAGE_SIZE);
    syncUrl(nextType, nextStatus);
    // If the visitor has scrolled down the grid, bring them back to the top of the results
    const top = section.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) {
      if (lenis) lenis.scrollTo(section.current, { offset: -100 });
      else section.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Load the next 9 when the end of the grid comes near
  useEffect(() => {
    if (!more || !sentinel.current) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible((v) => v + PAGE_SIZE), { rootMargin: "600px 0px" });
    io.observe(sentinel.current);
    return () => io.disconnect();
  }, [more, visible]);

  const filtered = type !== ALL || status !== ALL;
  const summary = `Showing ${results.length} ${results.length === 1 ? "project" : "projects"}`;

  return (
    <section ref={section} aria-labelledby="projects-title" className="rounded-42 bg-primary-white py-[calc(100*var(--u))] text-primary-green max-tab:py-[var(--section-pad)] max-mob:rounded-[22px]">
      <div className="mx-auto grid w-[min(calc(1610*var(--u)),calc(100%-2*var(--gutter)))] grid-cols-[calc(300*var(--u))_1fr] items-start gap-x-[calc(76*var(--u))] max-tab:grid-cols-1 max-tab:gap-y-[20px]">
        <h2 id="projects-title" className="flex min-h-[1.1em] items-center gap-8 font-display text-[18px] font-semibold uppercase leading-[1.1] tab:sr-only">
          <span aria-hidden="true" className="block size-[8px] shrink-0 bg-current" />
          <span className="trim-caps">Projects</span>
        </h2>

        {/* Desktop: sticky radio lists */}
        <div className="sticky top-[calc(130*var(--u))] grid gap-[calc(28*var(--u))] max-tab:hidden">
          <FilterHeader active={filtered} onReset={() => change(ALL, ALL)} className="mb-[calc(16*var(--u))]" />
          <RadioFilter title="Project Type" name="type" options={typeOptions} value={type} onChange={(v) => change(v, status)} />
          <RadioFilter title="Project Status" name="status" options={statusOptions} value={status} onChange={(v) => change(type, v)} />
        </div>

        {/* Tablet / phone: the Filter header, then two dropdowns side by side */}
        <div className="grid gap-[24px] tab:hidden">
          <FilterHeader active={filtered} onReset={() => change(ALL, ALL)} />
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[12px]">
            <DropdownFilter title="Project Type" options={typeOptions.map((o) => (o.value === ALL ? { ...o, label: "All" } : o))} value={type} onChange={(v) => change(v, status)} />
            <DropdownFilter title="Project Status" options={statusOptions.map((o) => (o.value === ALL ? { ...o, label: "All" } : o))} value={status} onChange={(v) => change(type, v)} align="right" />
          </div>
        </div>

        <div className="min-w-0">
          <p aria-live="polite" className="mb-[18px] text-[15px] text-primary-green/70 tab:sr-only">
            {summary}
          </p>

          {results.length ? (
            // Keyed on the filters: a filter change re-runs the cards' entrance, so the new set fades up in a short cascade
            // instead of swapping in place. Each batch of 9 cascades the same way as it loads.
            <ul
              key={`${type}-${status}`}
              className="grid grid-cols-3 gap-x-[calc(40*var(--u))] gap-y-[calc(48*var(--u))] max-tab:grid-cols-2 max-tab:gap-[20px] max-mob:grid-cols-1 max-mob:gap-[24px]"
            >
              {shown.map((item, i) => (
                <li key={item.id}>
                  <ProjectCard item={item} delay={(i % PAGE_SIZE) * 60} />
                </li>
              ))}
              {/* Placeholders for the next batch while it is on its way */}
              {more &&
                Array.from({ length: Math.min(3, results.length - visible) }, (_, i) => (
                  <li key={`skeleton-${i}`} aria-hidden="true">
                    <ProjectCardSkeleton />
                  </li>
                ))}
            </ul>
          ) : (
            <div className="grid justify-items-center gap-16 rounded-24 border border-dashed border-primary-green/25 px-24 py-[calc(80*var(--u))] text-center max-mob:py-[48px]">
              <p className="font-display text-[max(18px,calc(24*var(--u)))] font-semibold">No projects match these filters</p>
              <button type="button" onClick={() => change(ALL, ALL)} className="font-display text-[15px] font-medium underline underline-offset-4">
                Show all projects
              </button>
            </div>
          )}
          <div ref={sentinel} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
