import Image from "@/components/ui/ImageSpinner";
import { notFound } from "next/navigation";
import RelatedSlider from "@/components/initiative-details/RelatedSlider";
import StoryPhotos from "@/components/initiative-details/StoryPhotos";
import StoryRow, { Eyebrow } from "@/components/initiative-details/StoryRow";
import VisualStory from "@/components/initiative-details/VisualStory";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import Support from "@/components/team/Support";
import Icon from "@/components/ui/Icon";
import { buildMetadata } from "@/lib/metadata";
import { getInitiative, getInitiativeSlugs, getRelatedInitiatives } from "@/sanity/lib/initiatives";

// Initiative details (Figma: Annapurna). Photo banner with tags, title and region; then a cream panel holding the story rows
// (label left, content right), the Visual story, "Explore more initiatives" and the Get in touch panel.
// All content comes from the Initiative document in Sanity ("Details page" tab).

export async function generateStaticParams() {
  return (await getInitiativeSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await getInitiative(slug);
  if (!item) return { title: "Page not found", robots: { index: false, follow: false } };
  return buildMetadata({
    title: item.seo.title || `${item.title} - Sparsh Trust`,
    description: item.seo.description || item.objective || undefined,
    path: `/our-initiatives/${item.slug}`,
    image: item.seo.image,
    noIndex: item.seo.noIndex,
  });
}

// max-w-full + text-balance: a label too long for a narrow screen wraps inside its pill (kept padded by py) instead of overflowing.
const tag = "grid min-h-[max(34px,calc(48*var(--u)))] max-w-full place-items-center rounded-full border border-current px-[max(12px,calc(16*var(--u)))] py-[6px] text-center font-display text-badge font-semibold uppercase leading-[1.1] text-balance [overflow-wrap:anywhere]";

/** Banner tags: project type, then every focus tag, then the status. A focus tag repeating another tag is shown once. */
function bannerTags(item) {
  const status = item.status === "completed" ? "Completed" : "Ongoing";
  const seen = new Set();
  return [item.typeLabel, ...(item.focusTags || []), status].filter((t) => {
    const k = t?.toLowerCase();
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export default async function InitiativePage({ params }) {
  const { slug } = await params;
  const item = await getInitiative(slug);
  if (!item) notFound();
  const related = await getRelatedInitiatives(item);
  const tags = bannerTags(item);

  return (
    <main>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Initiatives", path: "/our-initiatives" }, { name: item.title, path: `/our-initiatives/${item.slug}` }]} />
      {/* Banner: the photo runs on below the section, behind the cream panel's rounded top */}
      <section
        aria-labelledby="initiative-title"
        className="relative isolate pt-[calc(251*var(--u))] pb-[calc(180*var(--u))] text-center text-primary-white max-tab:pt-[170px] max-tab:pb-[96px] max-mob:pt-[132px] max-mob:pb-[76px]"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[calc(100%+294*var(--u))] overflow-hidden rounded-b-24 bg-primary-green max-tab:h-[calc(100%+42px)]">
          <Image spinner={false} src={item.heroUrl} alt="" fill priority sizes="100vw" style={{ objectPosition: item.heroPosition }} className="object-cover" />
          <span className="absolute inset-0 bg-primary-green/60" />
        </div>
        <div className="container-site flex flex-col items-center gap-16 max-mob:gap-[12px]">
          {/* Many tags wrap onto centred rows; the max width keeps rows to roughly 5-6 pills so a long list reads as a tidy block */}
          <ul aria-label="Initiative categories" className="flex max-w-[max(320px,calc(1040*var(--u)))] flex-wrap justify-center gap-[max(6px,calc(8*var(--u)))] text-lime-soft">
            {tags.map((t) => (
              <li key={t} className={tag}>
                {t}
              </li>
            ))}
          </ul>
          <h1 id="initiative-title" className="max-w-[calc(1200*var(--u))] text-[max(40px,calc(64*var(--u)))] leading-none text-balance max-mob:text-[clamp(32px,9vw,44px)]">
            {item.title}
          </h1>
          <p className="inline-flex items-center gap-4 text-[max(13px,calc(16*var(--u)))] leading-[1.4] text-lime">
            <Icon src="/icons/pin-lime.svg" className="h-auto w-[max(10px,calc(12*var(--u)))]" />
            {item.region}
          </p>
        </div>
      </section>

      {/* Paper grain: a small pre-rendered PNG tile. (The SVG noise used on shorter sections is a live filter;
          tiled down a panel this tall it was redrawn while scrolling and made the page lag.) */}
      <div className="relative z-10 overflow-clip rounded-42 bg-primary-white bg-[url('/backgrounds/paper-tile.png')] bg-[length:512px_512px] bg-repeat pt-[calc(119*var(--u))] text-primary-green max-tab:pt-[var(--section-pad)] max-mob:rounded-[22px]">
        <StoryPhotos photos={item.photos} title={item.title}>
          <div className="container-site grid gap-92 max-mob:gap-[48px]">
            {item.rows.length ? (
              item.rows.map((row) => <StoryRow key={row.key} id={`story-${row.key}`} label={row.label} blocks={row.blocks} />)
            ) : (
              <p className="text-[18px] text-primary-green/70">More about this initiative is coming soon.</p>
            )}
            {/* Only when a video is uploaded: the play button always means a video */}
            {item.video && (
              <StoryRow id="visual-story" label="Visual story">
                <VisualStory title={item.title} video={item.video} poster={item.poster} />
              </StoryRow>
            )}
            <Icon src="/rules/initiative-divider.svg" className="block h-auto w-full -scale-x-100" />
          </div>
        </StoryPhotos>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="container-site mt-75 max-mob:mt-[48px]">
            <div className="grid justify-items-center gap-24 text-center max-mob:gap-[12px]">
              <Eyebrow>Related initiatives</Eyebrow>
              <h2 id="related-title">Explore More Initiatives.</h2>
            </div>
            <RelatedSlider items={related} />
          </section>
        )}

        <Support tone="none" className="pt-[calc(160*var(--u))] pb-[calc(119*var(--u))] max-mob:pt-[50px] max-mob:pb-[44px]" />
      </div>
    </main>
  );
}
