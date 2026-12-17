import Link from "next/link";
import Badge from "@/components/ui/Badge";
import PageHero from "@/components/ui/PageHero";
import { EMAIL_TOKEN } from "@/lib/content/legal";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Turns every email placeholder inside a paragraph into a mailto link to the site's contact email.
const withEmailLinks = (text, email) =>
  text.split(EMAIL_TOKEN).flatMap((part, i, arr) => {
    const out = [part];
    if (i < arr.length - 1)
      out.push(
        <a key={i} href={`mailto:${email}`} className="font-medium text-primary-green underline underline-offset-4 hover:no-underline">
          {email}
        </a>,
      );
    return out;
  });

/**
 * Privacy Policy / Terms & Conditions: the dark page intro, then a cream panel with a reading column
 * (numbered sections) and, on wide screens, a sticky list of sections to jump to.
 * `doc` = { title, intro, updated, sections: [{ heading, body: [paragraph | { list }], link? }] } (lib/content/legal.js).
 */
export default function LegalPage({ id, doc, email }) {
  return (
    <main>
      <PageHero id={id} title={doc.title} text={doc.intro} />
      <section
        aria-label={doc.title.join(" ")}
        className="rounded-t-42 bg-primary-white pt-[calc(110*var(--u))] pb-[calc(140*var(--u))] text-primary-green max-tab:pt-[56px] max-tab:pb-[72px] max-mob:rounded-t-[22px]"
      >
        <div className="mx-auto grid w-[min(calc(1240*var(--u)),calc(100%-2*var(--gutter)))] grid-cols-[calc(280*var(--u))_minmax(0,1fr)] items-start gap-x-[calc(96*var(--u))] max-tab:grid-cols-1">
          <nav aria-label="On this page" className="sticky top-[calc(130*var(--u))] grid gap-16 max-tab:hidden">
            <Badge tone="green">On this page</Badge>
            <ol className="grid gap-[max(8px,calc(10*var(--u)))] text-[max(14px,calc(15*var(--u)))] leading-[1.3]">
              {doc.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${slug(s.heading)}`} className="text-primary-green/70 transition-colors hover:text-primary-green">
                    {i + 1}. {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid gap-[max(36px,calc(56*var(--u)))]">
            <p className="font-display text-badge font-semibold uppercase text-primary-green/70">Last updated: {doc.updated}</p>
            {doc.sections.map((s, i) => (
              <article key={s.heading} id={slug(s.heading)} className="grid scroll-mt-[calc(130*var(--u))] gap-[max(12px,calc(16*var(--u)))] max-mob:scroll-mt-[100px]">
                <h2 className="text-[max(22px,calc(32*var(--u)))] leading-[1.15]">
                  <span>{i + 1}.</span> {s.heading}
                </h2>
                <div className="grid gap-[max(12px,calc(14*var(--u)))] text-[max(15px,calc(18*var(--u)))] leading-[1.6] text-primary-green/85 max-mob:text-[16px]">
                  {s.body.map((b, j) =>
                    typeof b === "string" ? (
                      <p key={j}>{withEmailLinks(b, email)}</p>
                    ) : (
                      <ul key={j} className="grid list-disc gap-8 pl-[1.2em] marker:text-primary-green/50">
                        {b.list.map((li) => (
                          <li key={li}>{withEmailLinks(li, email)}</li>
                        ))}
                      </ul>
                    ),
                  )}
                  {s.link && (
                    <p>
                      <Link href={s.link.href} className="font-medium text-primary-green underline underline-offset-4 hover:no-underline">
                        {s.link.label}
                      </Link>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
