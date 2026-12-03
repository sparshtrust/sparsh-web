"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";

export default function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div>
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div key={i}>
            <h3>
              <button
                type="button"
                id={`faq-button-${i}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className={`flex w-full items-center justify-between gap-12 text-left text-[max(19px,calc(28*var(--u)))] font-medium leading-none max-mob:min-h-[48px] max-mob:leading-[1.15] ${i === 0 ? "pt-0" : "pt-36"} ${expanded ? "pb-24" : "pb-36"} ${i === 0 && !expanded ? "pb-36" : ""}`}
              >
                {item.question}
                <Icon src={expanded ? "/icons/faq-minus.svg" : "/icons/faq-plus.svg"} className="h-auto w-20 shrink-0" />
              </button>
            </h3>
            <div
              id={`faq-answer-${i}`}
              role="region"
              aria-labelledby={`faq-button-${i}`}
              inert={!expanded}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="pb-36 text-[max(15px,calc(18*var(--u)))]">
                  {item.withContactLink ? (
                    <>
                      Go to the{" "}
                      <Link href="/contact" className="hover:underline hover:underline-offset-[3px]">
                        Contact Us
                      </Link>{" "}
                      page and fill the form. We will reach out to you as soon as possible.
                    </>
                  ) : (
                    item.answer
                  )}
                </p>
              </div>
            </div>
            <Icon src="/rules/faq.svg" className="h-px w-full max-w-none" />
          </div>
        );
      })}
    </div>
  );
}