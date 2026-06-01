import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

export const metadata: Metadata = {
  title: "Muhammad Waheed — Full-Stack Engineer · Laravel + MERN",
  description:
    "Senior full-stack engineer. Five years shipping end-to-end Laravel and MERN platforms for fintech, SaaS, and legal-tech teams.",
  openGraph: {
    title: "Muhammad Waheed — Full-Stack Engineer",
    description:
      "Full-stack engineering without the usual compromises. Laravel + MERN, five years in production.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body className="grain bg-bg text-fg antialiased">{children}</body>
    </html>
  );
}
