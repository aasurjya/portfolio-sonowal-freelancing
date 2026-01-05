import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Cursor from "@/components/Cursor";
import SoundManager from "@/components/SoundManager";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1a1e26",
};

export const metadata: Metadata = {
  title: {
    template: "%s | Khusbu Sonowal",
    default: "Khusbu Sonowal | Foreign Politics & Global Affairs",
  },
  description:
    "A future foreign policy analyst’s digital dossier. Understanding power, diplomacy, and the global order. Focused on South Asia, Europe, and Geopolitics.",
  keywords: [
    "Khusbu Sonowal",
    "Foreign Policy",
    "Geopolitics",
    "International Relations",
    "Diplomacy",
    "Political Science",
    "Gauhati University",
  ],
  authors: [{ name: "Khusbu Sonowal" }],
  creator: "Khusbu Sonowal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://khusbusonowal.com",
    title: "Khusbu Sonowal | Foreign Politics & Global Affairs",
    description: "Analyzing power, diplomacy, and the global order.",
    siteName: "Khusbu Sonowal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khusbu Sonowal | Foreign Politics & Global Affairs",
    description: "Analyzing power, diplomacy, and the global order.",
    creator: "@khusbusonowal",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased selection:bg-accent-highlight selection:text-bg-primary">
        <SoundManager />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
