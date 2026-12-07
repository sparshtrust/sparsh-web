import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

// Clash Display: headings (h1-h6) + button text
const clash = localFont({
  variable: "--font-clash",
  display: "swap",
  src: [
    { path: "./fonts/Clash_Display-Extralight.woff2", weight: "200", style: "normal" },
    { path: "./fonts/Clash_Display-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Clash_Display-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Clash_Display-Semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Clash_Display-Bold.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: { siteName: siteConfig.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#06392A" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${clash.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}