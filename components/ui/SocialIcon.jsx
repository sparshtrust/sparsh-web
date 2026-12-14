// Instagram / Facebook glyphs, drawn in currentColor so they take the colour of whatever they sit in.
export default function SocialIcon({ name, size = 18, strokeWidth = 1.5 }) {
  const common = { width: size, height: size, "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round" };
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" {...common}>
      <path d="M17 2.5h-2.5A4.5 4.5 0 0 0 10 7v3H7v4h3v7.5h4V14h3l1-4h-4V7.5a1 1 0 0 1 1-1h2.5Z" />
    </svg>
  );
}
