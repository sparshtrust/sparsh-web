import ContactSection from "@/components/contact/ContactSection";
import PageHero from "@/components/ui/PageHero";
import { contactHero } from "@/lib/content/contact";
import { buildMetadata } from "@/lib/metadata";

export const generateMetadata = () =>
  buildMetadata({
  title: "Contact Us - Sparsh Trust",
  description:
    "Get in touch with Sparsh Trust for questions, partnerships, donations or volunteering. Our team will get back to you as soon as possible.",
  path: "/contact",
});

export default function Contact() {
  return (
    <main>
      <PageHero id="contact-hero-title" title={contactHero.title} text={contactHero.text} />
      <ContactSection />
    </main>
  );
}
