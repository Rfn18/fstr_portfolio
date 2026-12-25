import type { Metadata } from "next";
import { Poppins, Geist_Mono } from "next/font/google";

import "./globals.css";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/footer/footer";
import SmoothScroll from "@/components/ui/smooth-scroll";
import CustomCursor from "@/components/ui/custom-cursor";
import { TransitionProvider } from "./_transition/TransitionProvider";
import { WebSiteSchema, PersonSchema } from "@/lib/structured-data";

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fstrzcode.my.id"),
  title: {
    default: "FstrzCode - Jasa Pembuatan Website Profesional & Web Development Indonesia",
    template: "%s | FstrzCode",
  },
  description:
    "Jasa pembuatan website profesional untuk UMKM, company profile, hotel, dan villa. Spesialisasi web development modern dengan Next.js, Laravel, dan computer vision. Solusi digital terpercaya untuk bisnis Indonesia.",
  keywords: [
    "jasa pembuatan website",
    "jasa website bisnis",
    "web development Indonesia",
    "jasa website UMKM",
    "jasa website company profile",
    "jasa pembuatan website hotel",
    "jasa website villa",
    "fullstack developer Indonesia",
    "pembuatan website profesional",
  ],
  authors: [{ name: "Fasterino Rafael Vabiansyah" }],
  creator: "Fasterino Rafael Vabiansyah",
  publisher: "FstrzCode",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://www.fstrzcode.my.id",
    siteName: "FstrzCode",
    title: "FstrzCode - Jasa Pembuatan Website Profesional & Web Development Indonesia",
    description:
      "Jasa pembuatan website profesional untuk UMKM, company profile, hotel, dan villa. Spesialisasi web development modern dengan Next.js, Laravel, dan computer vision.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FstrzCode - Jasa Pembuatan Website Profesional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FstrzCode - Jasa Pembuatan Website Profesional & Web Development Indonesia",
    description:
      "Jasa pembuatan website profesional untuk UMKM, company profile, hotel, dan villa. Spesialisasi web development modern.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.fstrzcode.my.id",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <WebSiteSchema />
        <PersonSchema />
      </head>
      <body
        className={`${poppins.variable} ${geistMono.variable} bg-background text-foreground font-sans transition-colors duration-300`}
      >
        <TransitionProvider>
          <CustomCursor />
          <Navbar />
          <SmoothScroll>{children}</SmoothScroll>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
