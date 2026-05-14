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
  title: "Elias Voss | Composer & Recording Artist",
  description: "Official portfolio of Elias Voss — composer, pianist, and sonic architect. Explore the discography, immersive sound worlds, and intimate lyrics of an artist whose music lingers long after the final note.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Elias Voss | Composer & Recording Artist",
    description: "Sound that lingers long after the last note fades.",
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
