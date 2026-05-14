import type { Metadata } from "next";
import { Bebas_Neue, DM_Mono } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

const siteUrl = new URL("https://ibad.vercel.app");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Muhammad Ibad | React & Next.js Frontend Developer",
  description:
    "Muhammad Ibad is a Frontend Developer with 5+ years building scalable web apps using React, Next.js, Tailwind CSS. Available for freelance & full-time roles.",
  keywords: [
    "Frontend Developer",
    "React Developer",
    "Next.js",
    "Tailwind CSS",
    "JavaScript",
    "UI Engineer",
    "Pakistan",
    "Next.js Engineer",
    "JavaScript Developer Karachi",
    "UI Developer Pakistan",
    "Tailwind CSS Developer",
    "Full Stack Frontend",
    "Web Application Developer",
    "Enterprise Portal Developer",
    "SaaS Frontend Engineer",
    "Performance Optimization",
    "Responsive Web Design",
    "REST API Integration",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Muhammad Ibad | React & Next.js Frontend Developer",
    description:
      "Muhammad Ibad is a Frontend Developer with 5+ years building scalable web apps using React, Next.js, Tailwind CSS. Available for freelance & full-time roles.",
    siteName: "ibad.io",
    locale: "en_PK",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Muhammad Ibad portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ibad | React & Next.js Frontend Developer",
    description:
      "Muhammad Ibad is a Frontend Developer with 5+ years building scalable web apps using React, Next.js, Tailwind CSS.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl.origin}/#person`,
      name: "Muhammad Ibad",
      email: "mailto:ibadfiction@gmail.com",
      jobTitle: "Frontend Developer",
      url: siteUrl.origin,
      image: `${siteUrl.origin}/opengraph-image`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK",
      },
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Performance Optimization",
        "REST API Integration",
        "Responsive Web Design",
        "Enterprise Portal Development",
        "SaaS Frontend Engineering",
      ],
      sameAs: [
        "https://github.com/ibadfiction",
        "https://www.linkedin.com/in/muhammad-ibad",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl.origin}/#website`,
      url: siteUrl.origin,
      name: "Muhammad Ibad — Portfolio",
      publisher: { "@id": `${siteUrl.origin}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${dmMono.variable}`}>
      <body className="min-h-dvh bg-background font-mono antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
