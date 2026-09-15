import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aqsa Tabassum — Full Stack Developer",
  description:
    "Full Stack Developer specializing in React, Next.js, Node.js & TypeScript. Building scalable web applications with modern technologies. Open to remote opportunities worldwide.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Web Developer",
    "Software Engineer",
    "Aqsa Tabassum",
    "Remote Developer",
  ],
  authors: [{ name: "Aqsa Tabassum" }],
  creator: "Aqsa Tabassum",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aqsatabassum.dev",
    title: "Aqsa Tabassum — Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Next.js, Node.js & TypeScript. Building scalable web applications.",
    siteName: "Aqsa Tabassum Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aqsa Tabassum — Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Next.js, Node.js & TypeScript.",
    creator: "@aqsatabassum",
  },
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#0a0d14" />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
