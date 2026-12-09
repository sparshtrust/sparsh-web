import { Fragment } from "react";
import { founders } from "@/lib/content/team";
import Icon from "@/components/ui/Icon";
import FounderGallery from "./FounderGallery";

// Cream rounded section: one row per founder, text on one side and the photo gallery on the other (alternating).
export default function Founders() {
  return (
    <section
      aria-label="Our founders"
      className="rounded-42 bg-primary-white py-[var(--section-pad)] text-primary-green max-mob:rounded-[22px]"
    >
      <div className="container-site grid gap-[var(--section-pad)] max-[768px]:gap-0">
        {founders.map((f, i) => {
          const flip = i % 2 === 1;
          return (
            <Fragment key={f.name}>
              {/* Phones: 40px, rule, 40px between founders */}
              {i > 0 && (
                <Icon
                  src="/rules/faq.svg"
                  className="min-[769px]:hidden my-[40px] h-px w-full max-w-none"
                />
              )}
              <article
                className={`grid items-center gap-x-[calc(154*var(--u))] max-tab:gap-x-32 max-[768px]:grid-cols-1 max-[768px]:gap-y-[16px] ${flip ? "grid-cols-[760fr_766fr]" : "grid-cols-[766fr_760fr]"}`}
              >
                <div
                  className={`grid gap-40 max-[768px]:contents ${flip ? "order-2 max-[768px]:order-none" : ""}`}
                >
                  <div className="grid gap-12 max-[768px]:order-1 max-[768px]:gap-[4px]">
                    <h2 className="text-[clamp(38px,calc(84*var(--u)),84px)] leading-none max-mob:text-[24px]">
                      {f.name}
                    </h2>
                    <p className="font-display text-[max(17px,calc(24*var(--u)))] font-semibold leading-[1.1] max-mob:text-[14px]">
                      {f.role}
                    </p>
                  </div>
                  <blockquote className="py-32 font-display text-[max(20px,calc(32*var(--u)))] font-medium leading-[1.3] max-[768px]:order-3 max-[768px]:py-0 max-mob:text-[20px]">
                    {f.quote}
                  </blockquote>
                  <div className="grid gap-[max(14px,calc(24*var(--u)))] text-[max(15px,calc(18*var(--u)))] max-[768px]:order-4 max-mob:text-[16px]">
                    {f.bio.map((p) => (
                      <p key={p.slice(0, 30)}>{p}</p>
                    ))}
                  </div>
                </div>
                <div className={`max-[768px]:order-2 ${flip ? "order-1" : ""}`}>
                  <FounderGallery name={f.name} photos={f.photos} />
                </div>
              </article>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
