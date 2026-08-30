import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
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
  title: "Fathur Rizqi | Full Stack Developer Portfolio",
  description:
    "Professional portfolio of Fathur Rizqi — Full Stack Developer experienced in building modern web applications with React, Next.js, Node.js, and cutting-edge technologies.",
  keywords: [
    "portfolio",
    "full stack developer",
    "web developer",
    "react",
    "next.js",
    "node.js",
  ],
  authors: [{ name: "Fathur Rizqi" }],
  openGraph: {
    title: "Fathur Rizqi | Full Stack Developer",
    description:
      "Professional portfolio of Fathur Rizqi — Full Stack Developer",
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
