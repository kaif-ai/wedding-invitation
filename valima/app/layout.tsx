import type { Metadata, Viewport } from "next";
import { Amiri_Quran, Cinzel, Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import { valima } from "@/lib/valima";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cinzel", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon", display: "swap" });
const amiriQuran = Amiri_Quran({ subsets: ["arabic"], weight: "400", variable: "--font-amiri-quran", display: "swap" });

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: valima.seo.title,
  description: valima.seo.description,
  openGraph: {
    type: "website",
    title: valima.seo.title,
    description: valima.seo.description,
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: valima.seo.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: valima.seo.title,
    description: valima.seo.description,
    images: ["/og-cover.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c3b31",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${pinyon.variable} ${amiriQuran.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
