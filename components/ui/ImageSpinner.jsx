"use client";

import Image from "next/image";
import { useState } from "react";

/** Tracks whether a photo has loaded (or failed). Spread `bind` on the <Image>; render <ImageSpinner /> next to it while `!loaded`.
 *  The ref check covers photos that were already cached before the page hydrated (onLoad would have been missed).
 *  `failed` is true when the file could not be loaded: show <ImageFallback /> instead. */
export function useImageLoaded(onLoad) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const done = () => setLoaded(true);
  return {
    loaded,
    failed,
    bind: {
      ref: (el) => {
        if (el?.complete && el.naturalWidth > 0) done();
      },
      onLoad: (e) => {
        done();
        onLoad?.(e);
      },
      onError: () => {
        setFailed(true);
        done();
      },
    },
  };
}

/** Fills its (relative) parent with a spinner. */
export function ImageSpinner() {
  return <span aria-hidden="true" className="img-spinner" />;
}

/** Shown in place of a photo that is missing or fails to load: the faint dove-and-hands mark, same as a donor card without a logo.
 *  Fills its (relative) parent, or, with `ratio` ("w/h"), is a block of that shape (for images that size themselves). */
export function ImageFallback({ ratio, className = "" }) {
  return <span aria-hidden="true" style={ratio ? { aspectRatio: ratio } : undefined} className={`img-fallback ${ratio ? "block" : "absolute inset-0"} ${className}`} />;
}

/** next/image that never shows a broken or empty box: the fallback mark replaces it when `src` is missing or the file fails.
 *  A spinner sits behind it until it has loaded (`spinner={false}` skips that). Fill images need a `relative` parent. */
export default function LoadingImage({ spinner = true, ...props }) {
  const { loaded, failed, bind } = useImageLoaded(props.onLoad);
  if (!props.src || failed) return <ImageFallback ratio={props.fill ? undefined : props.width && props.height ? `${props.width}/${props.height}` : undefined} className={props.fill ? "" : props.className} />;
  return (
    <>
      {spinner && !loaded && <ImageSpinner />}
      <Image {...props} {...bind} />
    </>
  );
}
