import type { Metadata } from "next";
import { Syne, JetBrains_Mono, Inter } from "next/font/google";
import CustomCursor from "@/components/ui/CustomCursor";
import CursorTrail from "@/components/ui/CursorTrail";
import Loader from "@/components/ui/Loader";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Nishant Jha | Full-Stack Developer",
  description:
    "Full-Stack Developer specializing in MERN stack, AI/ML integration, enterprise API integration with BOOMI & MuleSoft.",
  keywords: [
    "Nishant Jha",
    "Full Stack Developer",
    "MERN",
    "React",
    "Node.js",
    "LeetCode",
    "BOOMI",
    "MuleSoft",
    "Portfolio",
  ],
  openGraph: {
    title: "Nishant Jha | Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in MERN stack, AI/ML integration, enterprise API integration with BOOMI & MuleSoft.",
    type: "website",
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
      className={`${syne.variable} ${jetbrainsMono.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[var(--bg-primary)] font-sans text-[var(--white)] antialiased">
        <CustomCursor />
        <CursorTrail />
        <Loader />
        {children}
      </body>
    </html>
  );
}
