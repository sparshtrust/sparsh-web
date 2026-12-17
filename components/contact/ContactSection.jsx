import { contactInfo } from "@/lib/content/contact";
import { getSiteContact } from "@/sanity/lib/siteContact";
import SocialIcon from "@/components/ui/SocialIcon";
import ContactForm from "./ContactForm";

// Cream rounded panel: heading, text and email row on the left; the form card on the right (stacked on phones).
export default async function ContactSection() {
  const { email, socialLinks } = await getSiteContact();
  return (
    <section aria-labelledby="contact-title" className="rounded-t-42 bg-primary-white py-[var(--section-pad)] text-primary-green max-mob:rounded-t-[22px]">
      <div className="mx-auto grid w-[min(calc(1500*var(--u)),calc(100%-2*var(--gutter)))] grid-cols-[1fr_calc(740*var(--u))] items-start gap-x-[calc(120*var(--u))] max-tab:grid-cols-1 max-tab:gap-y-40">
        <div className="grid gap-[max(14px,calc(20*var(--u)))] max-mob:gap-[16px]">
          <h2 id="contact-title" className="max-w-[calc(640*var(--u))] max-tab:max-w-none">{contactInfo.title}</h2>
          <p className="max-w-[calc(520*var(--u))] text-[16px] max-tab:max-w-none">{contactInfo.text}</p>

          <a
            href={`mailto:${email}`}
            className="group mt-[max(8px,calc(24*var(--u)))] flex items-center gap-[14px] border-b border-primary-green/20 pb-16 max-mob:mt-[8px]"
          >
            <span aria-hidden="true" className="grid size-[44px] shrink-0 place-items-center rounded-full bg-primary-green text-primary-white">
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="1" width="16" height="12" rx="2" />
                <path d="m1.5 2.5 7.5 5.5 7.5-5.5" />
              </svg>
            </span>
            <span className="grid">
              <span className="font-display text-[12px] font-semibold uppercase tracking-[0.5px]">{contactInfo.emailLabel}</span>
              <span className="font-display text-[max(20px,calc(28*var(--u)))] font-normal leading-[1.2] max-mob:text-[20px]">{email}</span>
            </span>
            <svg aria-hidden="true" className="ml-auto shrink-0 transition-transform duration-300 group-hover:translate-x-4" width="5" height="9" viewBox="0 0 5 9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m1 1 3 3.5L1 8" />
            </svg>
          </a>

          {socialLinks.map((s) => (
            <a
              key={s.key}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-[14px] border-b border-primary-green/20 pb-16"
            >
              <span aria-hidden="true" className="grid size-[44px] shrink-0 place-items-center rounded-full bg-primary-green text-primary-white">
                <SocialIcon name={s.key} size={24} />
              </span>
              <span className="grid">
                <span className="font-display text-[12px] font-semibold uppercase tracking-[0.5px]">{s.rowLabel}</span>
                <span className="font-display text-[max(20px,calc(28*var(--u)))] font-normal leading-[1.2] max-mob:text-[20px]">{s.handle}</span>
              </span>
              <svg aria-hidden="true" className="ml-auto shrink-0 transition-transform duration-300 group-hover:translate-x-4" width="5" height="9" viewBox="0 0 5 9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m1 1 3 3.5L1 8" />
              </svg>
            </a>
          ))}
        </div>

        <ContactForm email={email} siteKey={process.env.RECAPTCHA_SITE_KEY} />
      </div>
    </section>
  );
}
