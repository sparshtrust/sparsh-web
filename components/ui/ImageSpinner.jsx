"use client";

import Image from "next/image";
import { useState } from "react";

/** Tracks whether a photo has loaded. Spread `bind` on the <Image>; render <ImageSpinner /> next to it while `!loaded`.
 *  The ref check covers photos that were already cached before the page hydrated (onLoad would have been missed). */
export function useImageLoaded(onLoad) {
  const [loaded, setLoaded] = useState(false);
  const done = () => setLoaded(true);
  return {
    loaded,
    bind: {
      ref: (el) => {
        if (el?.complete && el.naturalWidth > 0) done();
      },
      onLoad: (e) => {
        done();
        onLoad?.(e);
      },
      onError: done,
    },
  };
}

/** Fills its (relative) parent with a spinner. */
export function ImageSpinner() {
  return <span aria-hidden="true" className="img-spinner" />;
}

/** next/image with a spinner behind it until it has loaded. The parent must be `relative`. */
export default function LoadingImage(props) {
  const { loaded, bind } = useImageLoaded(props.onLoad);
  return (
    <>
      {!loaded && <ImageSpinner />}
      <Image {...props} {...bind} />
    </>
  );
}
