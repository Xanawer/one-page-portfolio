import "@simple/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";

const siteTitle = "James Lim - Portfolio";
const siteDescription =
  "Full-stack developer portfolio of James Lim Zhong Zhi — projects, experience, and skills in web development, AI, and mobile apps.";
const siteUrl = "https://www.jameslimzz.me";
const isVercel = Boolean(process.env.VERCEL);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: "James Lim Zhong Zhi",
    alternateName: "James Lim",
    url: siteUrl,
    email: "mailto:hello@jameslimzz.me",
    jobTitle: "Full-Stack Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Singapore",
      addressCountry: "SG",
    },
    knowsAbout: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Python",
      "FastAPI",
      "Tailwind CSS",
      "SQL",
      "Generative AI",
    ],
    sameAs: [
      "https://www.linkedin.com/in/Xanawer",
      "https://github.com/Xanawer",
    ],
  },
  hasPart: {
    "@type": "SoftwareSourceCode",
    name: "Asciility",
    description:
      "TypeScript library that turns GIFs, short videos, and procedural animations into embeddable ASCII art.",
    codeRepository: "https://github.com/Xanawer/asciility",
    url: "https://xanawer.github.io/asciility/",
    programmingLanguage: "TypeScript",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0b1e",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "James Lim Zhong Zhi", url: siteUrl }],
  creator: "James Lim Zhong Zhi",
  keywords: [
    "James Lim",
    "James Lim Zhong Zhi",
    "Full-Stack Developer",
    "Singapore",
    "TypeScript",
    "React",
    "Next.js",
    "Asciility",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "James Lim Portfolio",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-shell">
        {isVercel && (
          <>
            <SpeedInsights />
            <Analytics />
          </>
        )}
        {children}
      </body>
    </html>
  );
}
