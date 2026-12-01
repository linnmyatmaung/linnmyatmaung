import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import BackendHealthCheck from "@/components/BackendHealthCheck";
import { Analytics } from '@vercel/analytics/next';

const siteUrl = "https://linnmyatmaung.vercel.app";
const siteDescription =
  "Linn Myat Maung is a software developer and AI engineer in Yangon, Myanmar. Explore web and AI projects built with React, TypeScript, Next.js, and LangChain.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Linn Myat Maung",
      url: siteUrl,
      image: `${siteUrl}/images/linnmyatmaung.png`,
      jobTitle: "Software Developer and AI Engineer",
      description: siteDescription,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Yangon",
        addressCountry: "MM",
      },
      sameAs: [
        "https://github.com/linnmyatmaung",
        "https://www.linkedin.com/in/linn-myat-maung-48b4a8355/",
        "https://www.facebook.com/linn.myat.maung.662240",
      ],
      knowsAbout: [
        "Software development",
        "Artificial intelligence",
        "React",
        "TypeScript",
        "Next.js",
        "LangChain",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Linn Myat Maung Portfolio",
      inLanguage: "en",
      about: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "Linn Myat Maung | Software Developer & AI Engineer in Yangon",
  description: siteDescription,
  keywords: [
    "Software Developer",
    "AI Engineer",
    "React",
    "TypeScript",
    "LangChain",
    "Next.js",
    "Myanmar",
    "Linn Myat Maung",
    "Full Stack Developer",
  ],
  authors: [{ name: "Linn Myat Maung", url: "https://github.com/linnmyatmaung" }],
  creator: "Linn Myat Maung",
  openGraph: {
    title: "Linn Myat Maung | Software Developer & AI Engineer in Yangon",
    description: siteDescription,
    url: siteUrl,
    type: "website",
    locale: "en_US",
    siteName: "Linn Myat Maung Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Linn Myat Maung | Software Developer & AI Engineer in Yangon",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="font-sans"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Providers>
          <BackendHealthCheck />
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
