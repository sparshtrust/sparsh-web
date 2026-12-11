"use client";

import { useRef, useState } from "react";
import Script from "next/script";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import { contactForm, contactInfo } from "@/lib/content/contact";
import { validateContact } from "@/lib/contact-validation";

const label = "font-display text-[max(12px,calc(14*var(--u)))] font-medium text-primary-white max-mob:text-[14px]";
const field =
  "mt-8 block min-h-[max(40px,calc(46*var(--u)))] w-full rounded-[4px] bg-primary-white px-12 text-[max(14px,calc(16*var(--u)))] text-primary-green placeholder:text-primary-green/45 focus-visible:outline-lime autofill:shadow-[inset_0_0_0_1000px_var(--color-primary-white)] autofill:[-webkit-text-fill-color:var(--color-primary-green)] autofill:[transition:background-color_600000s_0s] max-mob:min-h-[44px] max-mob:text-[16px]";
const bad = "outline-2 outline-offset-0 outline-[#ff8f80]";
const empty = { name: "", email: "", phone: "", purpose: "", message: "", website: "" };
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

/** Gets an invisible reCAPTCHA v3 token for the "contact" action (empty string if the script is unavailable). */
function getRecaptchaToken() {
  return new Promise((resolve) => {
    const g = typeof window !== "undefined" ? window.grecaptcha : undefined;
    if (!RECAPTCHA_SITE_KEY || !g) return resolve("");
    g.ready(() => g.execute(RECAPTCHA_SITE_KEY, { action: "contact" }).then(resolve, () => resolve("")));
  });
}

function FieldError({ id, children }) {
  return children ? (
    <span id={id} role="alert" className="mt-4 block font-sans text-[13px] leading-[1.3] text-[#ff9d90]">
      {children}
    </span>
  ) : null;
}

/** Dark form card. Validates in the browser (same rules as the server), posts to /api/contact and answers with a thank-you / failed pop-up. */
export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // "success" | "error"
  const dialog = useRef(null);

  // Typing in a field clears its own error straight away
  const set = (key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };
  const input = (key, clean = (v) => v) => ({
    name: key,
    value: values[key],
    onChange: (e) => set(key, clean(e.target.value)),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  const finish = (outcome) => {
    setResult(outcome);
    dialog.current?.showModal();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const found = validateContact(values);
    if (Object.keys(found).length) {
      setErrors(found);
      e.currentTarget.querySelector("[aria-invalid='true']")?.focus();
      return;
    }
    setSending(true);
    try {
      const recaptchaToken = await getRecaptchaToken();
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, recaptchaToken }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setValues(empty);
        finish("success");
      } else if (res.status === 422 && data.errors) {
        setErrors(data.errors);
      } else {
        finish("error");
      }
    } catch {
      finish("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {RECAPTCHA_SITE_KEY && <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />}
      <form
        onSubmit={onSubmit}
        noValidate
        autoComplete="off"
        className="grid grid-cols-2 gap-x-[max(12px,calc(16*var(--u)))] gap-y-[max(14px,calc(20*var(--u)))] rounded-[max(16px,calc(24*var(--u)))] bg-primary-green p-[48px] text-primary-white max-mob:grid-cols-1 max-mob:gap-y-[16px] max-mob:p-[24px]"
      >
        <label className={label}>
          Full Name*
          <input {...input("name", (v) => v.replace(/[^A-Za-z\u00C0-\u024F .'-]/g, ""))} maxLength={60} autoComplete="off" placeholder="John Doe" className={`${field} ${errors.name ? bad : ""}`} />
          <FieldError id="name-error">{errors.name}</FieldError>
        </label>
        <label className={label}>
          Email*
          <input {...input("email", (v) => v.replace(/\s/g, ""))} type="email" maxLength={254} autoComplete="off" placeholder="john@email.com" className={`${field} ${errors.email ? bad : ""}`} />
          <FieldError id="email-error">{errors.email}</FieldError>
        </label>
        <label className={label}>
          Contact Number*
          <input {...input("phone", (v) => v.replace(/\D/g, "").slice(0, 10))} type="tel" inputMode="numeric" maxLength={10} autoComplete="off" placeholder="88888 99999" className={`${field} ${errors.phone ? bad : ""}`} />
          <FieldError id="phone-error">{errors.phone}</FieldError>
        </label>
        <div className={label}>
          <span>Purpose of Contact*</span>
          <Select
            name="purpose"
            options={contactForm.purposes}
            placeholder="Select purpose"
            value={values.purpose}
            invalid={Boolean(errors.purpose)}
            onChange={(v) => set("purpose", v)}
            className={`${field} cursor-pointer`}
          />
          <FieldError id="purpose-error">{errors.purpose}</FieldError>
        </div>
        <label className={`${label} col-span-full`}>
          Your Message
          <textarea {...input("message")} rows={5} maxLength={1000} placeholder="Type your message here" className={`${field} min-h-[calc(110*var(--u))] resize-none overflow-y-auto py-12 max-mob:min-h-[120px] ${errors.message ? bad : ""}`} />
          <FieldError id="message-error">{errors.message}</FieldError>
        </label>

        {/* Spam trap: hidden from people, bots fill it in */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={(e) => set("website", e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />

        <Button type="submit" loading={sending} className="col-span-full mt-4 w-full disabled:cursor-wait disabled:opacity-80">
          {sending ? "Sending…" : contactForm.submitLabel}
        </Button>
      </form>

      <dialog
        ref={dialog}
        aria-labelledby="contact-result-title"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(92%,460px)] rounded-[20px] bg-primary-white p-0 text-primary-green backdrop:bg-[#011811c7]"
      >
        <div className="grid justify-items-center gap-16 p-[clamp(24px,4vw,40px)] text-center">
          <span aria-hidden="true" className={`grid size-[56px] place-items-center rounded-full text-[28px] font-bold ${result === "success" ? "bg-lime text-primary-green" : "bg-[#c0392b] text-white"}`}>
            {result === "success" ? "✓" : "!"}
          </span>
          <h2 id="contact-result-title" className="text-[clamp(24px,4vw,32px)] leading-[1.1]">
            {result === "success" ? "Thank You!" : "Message Not Sent"}
          </h2>
          <p className="text-[16px]">
            {result === "success" ? (
              "We have received your message and our team will get back to you as soon as possible."
            ) : (
              <>
                Something went wrong and we could not send your message. Please try again, or write to us directly at{" "}
                <a href={`mailto:${contactInfo.email}`} className="font-semibold underline underline-offset-[3px]">{contactInfo.email}</a>.
              </>
            )}
          </p>
          <form method="dialog">
            <Button type="submit" className="w-fit">Close</Button>
          </form>
        </div>
      </dialog>
    </>
  );
}
