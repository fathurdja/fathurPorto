import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fathur Rahman | Full Stack Developer Portfolio",
  description:
    "Portfolio profesional Fathur Rahman — Full Stack Developer berpengalaman dalam membangun aplikasi web modern dengan React, Next.js, Node.js, dan teknologi terkini.",
  keywords: [
    "portfolio",
    "full stack developer",
    "web developer",
    "react",
    "next.js",
    "node.js",
  ],
  authors: [{ name: "Fathur Rahman" }],
  openGraph: {
    title: "Fathur Rahman | Full Stack Developer",
    description:
      "Portfolio profesional Fathur Rahman — Full Stack Developer",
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
      lang="id"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
