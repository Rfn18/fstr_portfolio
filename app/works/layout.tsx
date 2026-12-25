import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio & Proyek - Web Development & Computer Vision Projects",
  description:
    "Lihat portfolio proyek web development dan computer vision yang telah dikerjakan: sistem face recognition CCTV, patient tracker, HR management system, dan berbagai aplikasi web modern.",
  keywords: [
    "portfolio web developer",
    "proyek web development",
    "computer vision projects",
    "face recognition system",
    "healthcare web applications",
    "Next.js projects",
    "Laravel projects",
  ],
  openGraph: {
    title: "Portfolio & Proyek - Web Development & Computer Vision Projects",
    description:
      "Lihat portfolio proyek web development dan computer vision: sistem face recognition CCTV, patient tracker, HR management, dan aplikasi web modern.",
    url: "https://fstrzcode.my.id/works",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio & Proyek - Web Development & Computer Vision Projects",
    description:
      "Portfolio proyek web development dan computer vision yang telah dikerjakan.",
  },
  alternates: {
    canonical: "https://fstrzcode.my.id/works",
  },
};

export default function WorksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
