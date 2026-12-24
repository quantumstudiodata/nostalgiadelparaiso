import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PageTracker } from "@/components/site/page-tracker";
import { siteUrl } from "@/lib/email";
import { ADSENSE_CLIENT, SITE_NAME } from "@/lib/seo";
import { getSiteSeo } from "@/lib/site-seo";

// The fonts live in src/fonts (same files Google Fonts serves, latin subset, SIL Open Font License),
// so a build never depends on downloading them.
// The "… Fallback" faces are in globals.css.
const sansBody = localFont({
  variable: "--font-sans-body",
  src: [
    { path: "../fonts/dm-sans.woff2", weight: "400", style: "normal" },
    { path: "../fonts/dm-sans.woff2", weight: "500", style: "normal" },
    { path: "../fonts/dm-sans.woff2", weight: "700", style: "normal" },
  ],
  adjustFontFallback: false,
  fallback: ["DM Sans Fallback"],
});

const serifDisplay = localFont({
  variable: "--font-serif-display",
  src: [
    { path: "../fonts/fraunces.woff2", weight: "400", style: "normal" },
    { path: "../fonts/fraunces.woff2", weight: "600", style: "normal" },
    { path: "../fonts/fraunces.woff2", weight: "800", style: "normal" },
    { path: "../fonts/fraunces-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/fraunces-italic.woff2", weight: "600", style: "italic" },
    { path: "../fonts/fraunces-italic.woff2", weight: "800", style: "italic" },
  ],
  adjustFontFallback: false,
  fallback: ["Fraunces Fallback"],
});

// The blog list and post pages keep the original Wix look: Playfair titles, Cormorant headings.
const playfair = localFont({
  variable: "--font-playfair-src",
  src: [
    { path: "../fonts/playfair-display.woff2", weight: "400", style: "normal" },
    { path: "../fonts/playfair-display.woff2", weight: "700", style: "normal" },
    { path: "../fonts/playfair-display-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/playfair-display-italic.woff2", weight: "700", style: "italic" },
  ],
  adjustFontFallback: false,
  fallback: ["Playfair Display Fallback"],
});

const cormorant = localFont({
  variable: "--font-cormorant-src",
  src: [
    { path: "../fonts/cormorant-garamond.woff2", weight: "600", style: "normal" },
  ],
  adjustFontFallback: false,
  fallback: ["Cormorant Garamond Fallback"],
});

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSiteSeo();
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: seo.title, template: `%s | ${SITE_NAME}` },
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: "Ángeles Nava" }],
    creator: "Ángeles Nava",
    applicationName: SITE_NAME,
    openGraph: {
      type: "website",
      locale: "es_MX",
      siteName: SITE_NAME,
      title: seo.title,
      description: seo.description,
      url: "/",
      images: [{ url: "/images/hero-portada.jpg", width: 1920, height: 1282, type: "image/jpeg", alt: SITE_NAME }],
    },
    alternates: { types: { "application/rss+xml": [{ url: "/feed.xml", title: "Nostalgia del Paraíso" }] } },
    // Lets AdSense confirm the site belongs to the account.
    other: { "google-adsense-account": ADSENSE_CLIENT },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: ["/images/hero-portada.jpg"] },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${sansBody.variable} ${serifDisplay.variable} ${playfair.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <PageTracker />
      </body>
    </html>
  );
}
