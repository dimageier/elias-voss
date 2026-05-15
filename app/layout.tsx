import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, EB_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dimitri Geier | AI-Generated Music & Visuals",
  description: "Official portfolio of Dimitri Geier — Fort Lauderdale-based AI artist creating generative music, lyrics, and music videos inspired by The Urantia Book. Explore the discography on Urantian Beats.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Dimitri Geier | AI-Generated Music & Visuals",
    description: "Making AI music and music videos. Urantian Beats, 2026.",
    url: "https://dimageier.github.io/elias-voss",
    images: [{ url: "https://picsum.photos/id/1016/1200/630" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${ebGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#F4F4F4]">
        {children}
        <Toaster position="top-center" richColors closeButton className="sonner-toaster" />
      </body>
    </html>
  );
}
