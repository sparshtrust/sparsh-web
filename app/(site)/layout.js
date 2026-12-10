import { Analytics } from "@vercel/analytics/next";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ScrollLock from "@/components/layout/ScrollLock";

// Public site layout (everything except the Sanity Studio at /admin): fixed header + footer on every page,
// with Lenis smooth scrolling (it switches itself off for users who prefer reduced motion).
export default function SiteLayout({ children }) {
  return (
    <ReactLenis root options={{ autoRaf: true, anchors: true, stopInertiaOnNavigate: true }}>
      <ScrollLock />
      <Header />
      {children}
      <Footer />
      <Analytics />
    </ReactLenis>
  );
}
