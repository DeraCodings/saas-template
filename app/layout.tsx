import type React from "react";
import type { Metadata } from "next";
import { Sora, Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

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

export const metadata: Metadata = {
  title: "RepurposeAI – Repurpose Your Content with AI",
  description:
    "Turn your blog posts and articles into LinkedIn posts and Twitter threads effortlessly. RepurposeAI helps you stay consistent across platforms with just one piece of content.",
  openGraph: {
    title: "RepurposeAI – Repurpose Your Content with AI",
    description:
      "Create a 3x content from one article. RepurposeAI turns your blog posts into social-ready content for LinkedIn & Twitter.",
    url: "https://repurpose-ai.vercel.app/",
    siteName: "RepurposeAI",
    images: [
      {
        url: "https://repurpose-ai.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RepurposeAI – Repurpose Your Content with AI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RepurposeAI – Repurpose Your Content with AI",
    description:
      "Create a 3x content from one article. Save time. Stay consistent.",
    images: ["https://repurpose-ai.vercel.app/og-image.jpg"],
    creator: "@chideracode",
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
      className={`${sora.variable} ${inter.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="SsruViMGzWecBsvUUipB2obWa0hfYK_kp57_ZiHs6Gk"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="font-inter">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  );
}
