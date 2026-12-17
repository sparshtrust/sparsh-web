import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";
import { faqIntro } from "@/lib/content/faq";
import { getFaqs } from "@/sanity/lib/faqs";
import FaqList from "./FaqList";

/** `page` = which page's FAQs to show ("home" | "donors"), as ticked on each FAQ in Studio. */
export default async function Faq({ page = "home" }) {
  const faqs = await getFaqs(page);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="min-h-794 bg-primary-white bg-[url('/backgrounds/paper-tile.png')] bg-[length:512px_512px] py-[var(--section-pad)] text-primary-green"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="grid grid-cols-[32.38%_50.06%] justify-between max-tab:grid-cols-[39%_55%] max-mob:grid-cols-1 max-mob:gap-36">
        <div className="grid content-start gap-16">
          <Badge tone="green">{faqIntro.badge}</Badge>
          <h2 id="faq-title" className="mt-8">
            {faqIntro.title}
          </h2>
          <p>{faqIntro.text}</p>
        </div>
        <FaqList items={faqs} />
      </Container>
    </section>
  );
}