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
  title: "Srikanth Gadala — Software Engineer // NEXUS",
  description:
    "A next-gen interactive universe. Full-stack software engineer with 5 years building production SaaS and financial systems with Java, Python, Go, TypeScript, and multi-cloud AWS · Azure · GCP.",
  keywords: ["portfolio", "full stack", "java", "python", "go", "typescript", "react", "graphql", "aws", "azure", "gcp", "software engineer", "3d", "webgl"],
  authors: [{ name: "Srikanth Gadala" }],
  openGraph: {
    title: "Srikanth Gadala — Software Engineer",
    description:
      "An immersive sci-fi portfolio. Java · Python · Go · TypeScript · AWS · Azure · GCP.",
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
