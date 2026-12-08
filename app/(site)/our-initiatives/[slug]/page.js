import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import Support from "@/components/team/Support";
import Icon from "@/components/ui/Icon";
import { buildMetadata } from "@/lib/metadata";
import { getInitiative, getInitiativeSlugs } from "@/sanity/lib/initiatives";

// Interim layout (no design yet): dark intro, then story text beside the photo gallery, then the "Get in touch" panel.
// All content comes from the Initiative document in Sanity ("Details page" tab).

export async function generateStaticParams() {
  return (await getInitiativeSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await getInitiative(slug);
  if (!item) return {};
  return buildMetadata({
    title: item.seo.title || `${item.title} - Sparsh Trust`,
    description: item.seo.description || item.objective || undefined,
    path: `/our-initiatives/${item.slug}`,
    image: item.seo.image,
    noIndex: item.seo.noIndex,
  });
}

const pill = "inline-grid min-h-[max(34px,calc(40*var(--u)))] place-items-center rounded-full border border-current px-[max(12px,calc(16*var(--u)))] font-display text-badge font-semibold uppercase leading-[1.1]";

const text = {
  block: { normal: ({ children }) => <p>{children}</p> },
  list: { bullet: ({ children }) => <ul className="grid list-disc gap-8 pl-[1.2em]">{children}</ul> },
};

export default async function InitiativePage({ params }) {
  const { slug } = await params;
  const item = await getInitiative(slug);
  if (!item) notFound();

  return (
    <main>
      <section
        aria-labelledby="initiative-title"
        className="relative isolate overflow-clip bg-primary-green bg-[url('/backgrounds/hero.svg')] bg-top bg-no-repeat [background-size:min(100%,1920px)_auto] pt-[calc(190*var(--u))] pb-[calc(88*var(--u))] max-mob:pt-[124px] max-mob:pb-[48px] max-mob:[background-size:1920px_auto]"
      >
        <div className="container-site grid justify-items-center gap-[max(14px,calc(20*var(--u)))] text-center max-mob:justify-items-start max-mob:text-left">
          <nav aria-label="Breadcrumb" className="text-[max(13px,calc(15*var(--u)))] text-primary-white/70">
            <Link href="/our-initiatives" className="transition-colors hover:text-lime">Our Initiatives</Link>
            <span aria-hidden="true" className="mx-8">/</span>
            <span aria-current="page" className="text-primary-white">{item.title}</span>
          </nav>
          <h1 id="initiative-title" className="max-w-[calc(1100*var(--u))] text-[calc(64*var(--u))] leading-[1.05] max-tab:text-[clamp(38px,6.5vw,64px)] max-mob:text-[34px]">
            {item.title}
          </h1>
          <p className="inline-flex items-center gap-8 text-[max(14px,calc(18*var(--u)))] text-lime">
            <Icon src="/icons/pin-lime.svg" className="h-auto w-[max(11px,calc(14*var(--u)))]" />
            {item.region}
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-lime max-mob:justify-start">
            <span className={pill}>{item.typeLabel}</span>
            <span className={pill}>{item.status === "completed" ? "Completed" : "Ongoing"}</span>
          </div>
          {item.objective && (
            <p className="mt-8 w-[min(100%,calc(820*var(--u)))] text-[max(16px,calc(20*var(--u)))] leading-[1.5] whitespace-pre-line text-primary-white/85 max-tab:w-[min(100%,600px)]">
              {item.objective}
            </p>
          )}
        </div>
      </section>

      <section aria-label={`About ${item.title}`} className="rounded-t-42 bg-primary-white py-[calc(110*var(--u))] text-primary-green max-tab:py-[var(--section-pad)] max-mob:rounded-t-[22px]">
        <div className="mx-auto grid w-[min(calc(1500*var(--u)),calc(100%-2*var(--gutter)))] grid-cols-2 items-start gap-x-[calc(96*var(--u))] gap-y-[48px] max-tab:grid-cols-1">
          <div className="sticky top-[calc(130*var(--u))] grid gap-[max(28px,calc(44*var(--u)))] max-tab:static">
            {item.sections.length ? (
              item.sections.map((s) => (
                <article key={s._key} className="grid gap-[max(10px,calc(14*var(--u)))]">
                  <h2 className="text-[max(22px,calc(32*var(--u)))] leading-[1.15]">{s.heading}</h2>
                  <div className="grid gap-[max(10px,calc(14*var(--u)))] text-[max(15px,calc(18*var(--u)))] leading-[1.6] text-primary-green/85 max-mob:text-[16px]">
                    <PortableText value={s.body || []} components={text} />
                  </div>
                </article>
              ))
            ) : (
              <p className="text-[18px] text-primary-green/70">More about this initiative is coming soon.</p>
            )}
          </div>

          <div className="grid gap-[max(12px,calc(20*var(--u)))]">
            <div className="relative aspect-[16/11] overflow-hidden rounded-24 max-mob:rounded-16">
              <Image src={item.coverUrl} alt={item.imageAlt || item.title} fill priority sizes="(max-width: 1000px) 90vw, 700px" className="object-cover" />
            </div>
            {item.gallery.length > 0 && (
              <ul aria-label="Photo gallery" className="columns-2 gap-[max(12px,calc(20*var(--u)))]">
                {item.gallery.map((g) => (
                  <li key={g.key} className="mb-[max(12px,calc(20*var(--u)))] break-inside-avoid overflow-hidden rounded-[max(12px,calc(18*var(--u)))]">
                    <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(max-width: 1000px) 45vw, 340px" className="h-auto w-full" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <Support tone="cream" />
    </main>
  );
}
