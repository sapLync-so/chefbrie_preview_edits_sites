import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { StructuredData } from "@/components/StructuredData";
import { CHEF_BRIE_CANONICAL_URL, isPreviewSearchBlocked } from "@/lib/site-metadata";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const previewBlocked = isPreviewSearchBlocked();

export const metadata: Metadata = {
  metadataBase: new URL(CHEF_BRIE_CANONICAL_URL),
  title: "Chef Brie | Private Chef - New Jersey & Pennsylvania",
  description:
    "Private chef. Culinary storyteller. Crafting unforgettable dining experiences — one plate at a time. Micro-catering, meal prep, and Brie's Supper Club.",
  keywords: [
    "Chef Brie",
    "Chef Brie LLC",
    "private chef",
    "micro-catering",
    "meal prep",
    "brunch catering",
    "supper club",
    "New Jersey",
    "Pennsylvania",
  ],
  alternates: {
    canonical: CHEF_BRIE_CANONICAL_URL,
  },
  robots: previewBlocked
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : { index: true, follow: true },
  openGraph: {
    title: "Chef Brie | Private Chef",
    description: "Crafting unforgettable dining experiences — one plate at a time.",
    type: "website",
    url: CHEF_BRIE_CANONICAL_URL,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}