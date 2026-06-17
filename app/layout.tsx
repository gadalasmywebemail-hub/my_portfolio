import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Srikanth Gadala — Full Stack Engineer // NEXUS",
  description:
    "A next-gen interactive universe. Full Stack Application Engineer with 3+ years building enterprise and fintech systems with Java, Spring Boot, React, and AWS.",
  keywords: ["portfolio", "full stack", "java", "spring boot", "react", "aws", "software engineer", "3d", "webgl"],
  authors: [{ name: "Srikanth Gadala" }],
  openGraph: {
    title: "Srikanth Gadala — Full Stack Engineer",
    description:
      "An immersive sci-fi portfolio. Java · Spring Boot · React · AWS.",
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
      className={`${inter.variable} ${display.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
