/* eslint-disable @next/next/no-img-element */
// Small decorative SVG icons (served as-is, no optimisation needed).
export default function Icon({ src, className = "" }) {
  return <img src={src} alt="" className={className} draggable={false} />;
}