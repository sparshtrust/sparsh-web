// CSS recreation of the Figma "Layered Arc Wave Fill" shader (static look + film grain).
// The original is WebGPU code for Figma's runtime; this is the draft equivalent.
// Variants mirror the Figma params: donation (arcs, very faint), timeline (lime aurora), footer (forest aurora).
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

const variants = {
  donation: {
    opacity: 0.2,
    backgroundColor: "#06392A",
    backgroundImage:
      "repeating-radial-gradient(circle at 26% 50%, #09503B 0, #06392A calc(var(--u) * 150), #09503B calc(var(--u) * 300))",
  },
  timeline: {
    backgroundColor: "#BCDB57",
    backgroundImage:
      "radial-gradient(ellipse 55% 60% at 51% 39%, rgba(245,255,146,0.85), rgba(245,255,146,0) 100%), radial-gradient(ellipse 35% 40% at 97% 92%, rgba(188,219,87,0.6), rgba(188,219,87,0) 100%)",
  },
  footer: {
    backgroundColor: "#06392A",
    backgroundImage:
      "radial-gradient(ellipse 80% 55% at 50% 100%, #09503B, rgba(9,80,59,0) 100%), radial-gradient(ellipse 28% 22% at 89% 94%, rgba(206,241,123,0.37), rgba(206,241,123,0) 100%)",
  },
};

export default function ShaderBackground({ variant }) {
  const { opacity, ...style } = variants[variant];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ opacity }}>
      <div className="absolute inset-0" style={style} />
      <div className="absolute inset-0 opacity-[0.16] mix-blend-soft-light" style={{ backgroundImage: GRAIN }} />
    </div>
  );
}