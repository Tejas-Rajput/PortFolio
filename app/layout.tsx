import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeScript from "@/components/ThemeScript";
import ConsentAnalytics from "@/components/ConsentAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tejas Rajput — Software Engineer",
  description:
    "Full-stack Software Engineer building AI-powered systems, payment integrations, and scalable backend services with Python, Java, Spring Boot, React and Next.js.",
  keywords: [
    "Tejas Rajput",
    "Software Engineer",
    "Full Stack Developer",
    "Spring Boot",
    "Postgre Sql",
    "Next.js",
    "AI Engineer",
    "Pune",
  ],
  authors: [{ name: "Tejas Rajput" }],
  openGraph: {
    title: "Tejas Rajput — Software Engineer",
    description:
      "Full-stack Software Engineer building AI-powered systems and scalable backend services.",
    type: "website",
  },
  themeColor: "#ef1a2d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans bg-bg text-foreground">
        {children}
        <ConsentAnalytics />
      </body>
    </html>
  );
}
