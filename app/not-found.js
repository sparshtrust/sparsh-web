import Image from "next/image";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";

export const metadata = { title: "Page not found", robots: { index: false, follow: false } };

// Rendered for every unknown URL. It lives outside the (site) layout, so it adds the header and footer itself.
export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section
          aria-labelledby="not-found-title"
          className="relative isolate flex min-h-[calc(900*var(--u))] flex-col items-center justify-center overflow-clip bg-primary-green bg-[url('/backgrounds/hero.svg')] bg-top bg-no-repeat [background-size:min(100%,1920px)_auto] max-mob:[background-size:1920px_auto] px-[var(--gutter)] pt-[calc(160*var(--u))] pb-[calc(100*var(--u))] text-center max-mob:min-h-0 max-mob:pt-[132px] max-mob:pb-56"
        >
          {/* The logo image sits in the zero. Its size is in em, so it scales with the numerals. */}
          <p aria-hidden="true" className="relative font-display text-[min(380px,calc(560*var(--u)))] leading-[0.8] font-semibold text-lime max-mob:text-[150px] max-mob:font-semibold">
            404
            <Image
              src="/images/404-logo.webp"
              alt=""
              width={104}
              height={120}
              unoptimized
              className="absolute top-[48%] left-1/2 h-auto w-[0.2em] -translate-x-1/2 -translate-y-1/2"
            />
          </p>

          <h1 id="not-found-title" className="capitalize mt-[calc(48*var(--u))] max-w-[calc(900*var(--u))] text-[calc(64*var(--u))] font-semibold leading-[1.1] max-tab:max-w-[520px] max-tab:text-[clamp(40px,6.5vw,64px)] max-mob:mt-24 max-mob:text-[32px]">
            Looks Like This Page
            <br />
            Wandered Off
          </h1>
          <p className="mt-16 max-w-[calc(520*var(--u))] text-[16px] text-primary-white/80 max-tab:max-w-[420px]">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            <br />
            Let&apos;s get you back on track.
          </p>
          <Button href="/" className="mt-32">
            Back To Home
          </Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
