// CSS recreation of the Figma "Layered Arc Wave Fill" shader (static look + film grain).
// The original is WebGPU code for Figma's runtime; this is the draft equivalent.
// Variants mirror the Figma params: donation (arcs, very faint), timeline (lime aurora), footer (forest aurora).
// The timeline glow and the footer's corner glow float slowly, underneath the grain.
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

// Neutral grey grain (as in the Figma shader): it lightens and darkens evenly, so it reads on bright lime too.
const FILM_GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='1.8 0 0 0 -.4 1.8 0 0 0 -.4 1.8 0 0 0 -.4 0 0 0 0 1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

// The Figma "Soft Aurora" glow (used in the footer) is a gaussian, exp(-d² / spread²): no core and no edge.
// These stops sample it from the centre out to 2 × spread, so a gradient is 4 × spread wide.
const FALLOFF = [1, 0.939, 0.779, 0.57, 0.368, 0.21, 0.105, 0.047, 0];
const glow = (rgb, strength = 1) =>
  `radial-gradient(closest-side, ${FALLOFF.map((a, i) => `rgb(${rgb} / ${+(a * strength).toFixed(3)}) ${i * 12.5}%`).join(", ")})`;

// How It Works: a more defined "ball" of #F5FF92, with a soft centre.
const TIMELINE_GLOW =
  "radial-gradient(closest-side, rgb(245 255 146 / 0.85) 0%, rgb(245 255 146 / 0.8) 30%, rgb(245 255 146 / 0.6) 55%, rgb(245 255 146 / 0.25) 78%, rgb(245 255 146 / 0) 100%)";
// Footer, bottom right: lime light added onto the forest at 0.37, spread 0.42 × section height.
const FOOTER_GLOW = glow("206 241 123", 0.37);

// Two glows on different clocks and starting points, so they don't move together.
// --drift-time = one pass, --drift-delay = where in the path it starts, --drift-rest = position when motion is off.
const TIMELINE_BALLS = [
  {
    x: "[--drift-time:20s] [--drift-delay:-9s] [--drift-rest:80%]",
    y: "[--drift-time:15s] [--drift-delay:-4s] [--drift-rest:20%]",
  },
  {
    x: "[--drift-time:23s] [--drift-delay:-40s] [--drift-rest:20%]",
    y: "[--drift-time:17s] [--drift-delay:-21s] [--drift-rest:80%]",
  },
];

/** Lime field, two soft glows that float around like a screensaver, and grain on top.
 *  The glows stay in the green panel (right half beside the photo, the whole section on mobile).
 *  Their centres travel edge to edge, so up to half of each goes past the frame.
 *  X and Y run on different clocks, so the path keeps changing instead of retracing one line. */
function TimelineBackground({ mirrored = false }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-lime">
      <div className={`absolute inset-y-0 w-1/2 overflow-hidden max-[768px]:w-full ${mirrored ? "left-0" : "right-0"}`}>
        {TIMELINE_BALLS.map(({ x, y }) => (
          <div key={x} className={`drift-x absolute inset-0 ${x}`}>
            <div className={`drift-y absolute inset-0 ${y}`}>
              <div
                className="absolute top-0 left-0 aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2 max-[768px]:w-[75%]"
                style={{ backgroundImage: TIMELINE_GLOW }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 opacity-[0.22] mix-blend-overlay" style={{ backgroundImage: FILM_GRAIN }} />
    </div>
  );
}

/** Faint rings that flow outward from the middle of the Donation text panel
 *  (left half beside the photo, the whole section on mobile). */
function DonationRipple() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="ripple absolute inset-y-0 left-0 w-1/2 opacity-20 max-[768px]:w-full max-[768px]:[--ripple-x:0%]" />
    </div>
  );
}

/** Floats slowly around the footer's bottom right corner. */
function FooterGlow() {
  return (
    <div className="drift-x absolute inset-0 mix-blend-plus-lighter [--drift-rest:0%] [--drift-from:-22%] [--drift-to:6%]">
      <div className="drift-y absolute inset-0 [--drift-from:-18%] [--drift-to:4%]">
        <div
          className="absolute top-[94%] left-[89%] aspect-square h-[168%] -translate-x-1/2 -translate-y-1/2 max-mob:h-auto max-mob:w-[220%]"
          style={{ backgroundImage: FOOTER_GLOW }}
        />
      </div>
    </div>
  );
}

const variants = {
  footer: {
    backgroundColor: "#06392A",
    backgroundImage:
      "radial-gradient(ellipse 80% 55% at 50% 100%, #09503B, rgba(9,80,59,0) 100%)",
  },
};

export default function ShaderBackground({ variant, mirrored = false }) {
  if (variant === "timeline") return <TimelineBackground mirrored={mirrored} />;
  if (variant === "donation") return <DonationRipple />;
  const { opacity, ...style } = variants[variant];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ opacity }}>
      <div className="absolute inset-0" style={style} />
      {variant === "footer" && <FooterGlow />}
      <div className="absolute inset-0 opacity-[0.16] mix-blend-soft-light" style={{ backgroundImage: GRAIN }} />
    </div>
  );
}