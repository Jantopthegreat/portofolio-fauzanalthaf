import type { Metadata } from "next";
import {
  Allura,
  Cormorant_Garamond,
  Geist,
  Geist_Mono,
  Lora,
  Newsreader,
  UnifrakturCook,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-editorial",
});

const luxuryDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-luxury-display",
  display: "swap",
});

const luxuryBody = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-luxury-body",
  display: "swap",
});

const oldLondon = localFont({
  src: "./fonts/OldLondon.ttf",
  weight: "400",
  variable: "--font-old-london",
  display: "swap",
});

const unifraktur = UnifrakturCook({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-blackletter",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const signatureFont = Allura({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-signature",
});

export const metadata: Metadata = {
  title: "Fauzan Althaf Rianto — Portfolio",
  description:
    "Portfolio of Fauzan Althaf Rianto — Full-Stack Web Developer & Applied AI/ML Engineer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oldLondon.variable} ${geistSans.variable} ${geistMono.variable} ${signatureFont.variable} ${newsreader.variable} ${unifraktur.variable} ${luxuryDisplay.variable} ${luxuryBody.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
