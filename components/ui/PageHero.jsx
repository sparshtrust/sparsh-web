// Dark page intro on the same textured background as the home hero: centred title (one entry per line) + text.
// `children` render below (e.g. the stats row on Our Story).
export default function PageHero({ id, title, text, children }) {
  return (
    <section
      aria-labelledby={id}
      className="relative isolate overflow-clip bg-primary-green bg-[url('/backgrounds/hero.svg')] bg-top bg-no-repeat [background-size:min(100%,1920px)_auto] max-mob:[background-size:1920px_auto] pt-[calc(200*var(--u))] pb-[calc(88*var(--u))] max-mob:pt-[132px] max-mob:pb-[52px]"
    >
      <div className="container-site flex flex-col items-center gap-16 text-center max-mob:items-start max-mob:text-left">
        <h1 id={id} className="capitalize text-[calc(64*var(--u))] leading-none max-tab:text-[clamp(40px,6.5vw,64px)] max-mob:text-[32px]">
          {title.map((line, i) => (
            <span key={line}>
              {/* Lines break only from tablet up; on phones the title just wraps */}
              {i > 0 && (
                <>
                  <br className="max-mob:hidden" />{" "}
                </>
              )}
              {line}
            </span>
          ))}
        </h1>
        <p className="w-[min(100%,calc(816*var(--u)))] text-[16px] leading-[1.4] text-primary-white/80 max-tab:w-[min(100%,550px)]">{text}</p>
      </div>
      {children}
    </section>
  );
}
