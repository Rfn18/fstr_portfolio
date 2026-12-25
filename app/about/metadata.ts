import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Saya - Full-stack Developer & Software Engineer",
  description:
    "Mahasiswa Software Engineering yang fokus membangun solusi web full-stack, computer vision, dan aplikasi modern. Spesialisasi Next.js, Laravel, Python, dan teknologi web terkini.",
  keywords: [
    "fullstack developer Indonesia",
    "software engineer",
    "web developer",
    "computer vision developer",
    "Next.js developer",
    "Laravel developer",
  ],
  openGraph: {
    title: "Tentang Saya - Full-stack Developer & Software Engineer",
    description:
      "Mahasiswa Software Engineering yang fokus membangun solusi web full-stack, computer vision, dan aplikasi modern.",
    url: "https://www.fstrzcode.my.id/about",
    type: "profile",
    images: [
      {
        url: "/images/me-almet1.jpg",
        width: 1200,
        height: 630,
        alt: "Fasterino Rafael Vabiansyah - Full-stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Saya - Full-stack Developer & Software Engineer",
    description:
      "Mahasiswa Software Engineering yang fokus membangun solusi web full-stack, computer vision, dan aplikasi modern.",
    images: ["/images/me-almet1.jpg"],
  },
  alternates: {
    canonical: "https://www.fstrzcode.my.id/about",
  },
};
