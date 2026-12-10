"use client";

import { useLenis } from "lenis/react";
import { useEffect } from "react";

/** Keeps the page from scrolling behind a popup: while any modal <dialog> is open, smooth scrolling is paused
 *  (the CSS in globals.css handles the native scrollbar). Covers every popup on the site, present and future. */
export default function ScrollLock() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const sync = () => (document.querySelector("dialog[open]") ? lenis.stop() : lenis.start());
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["open"] });
    sync();
    return () => {
      observer.disconnect();
      lenis.start();
    };
  }, [lenis]);
  return null;
}
