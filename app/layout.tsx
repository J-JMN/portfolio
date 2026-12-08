import type { Metadata } from "next";
import SectionLink from "@/components/layout/SectionLink";
import { Analytics } from "@vercel/analytics/next";
import { brandInfo, founderInfo } from "@/lib/data";
import { defaultDescription, openGraphSite, siteUrl, socialImage } from "@/lib/site";
import Navbar from "@/components/layout/Navbar";
import SiteMotion from "@/components/layout/SiteMotion";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Website Development Studio in Nairobi, Kenya | INTAVOR",
    template: "%s | INTAVOR",
  },
  description: defaultDescription,
  applicationName: "INTAVOR",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
        sizes: "256x256",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  openGraph: {
    ...openGraphSite,
    title: "Website Development Studio in Nairobi, Kenya | INTAVOR",
    description: defaultDescription,
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Studio in Nairobi, Kenya | INTAVOR",
    description: defaultDescription,
    images: [socialImage],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: brandInfo.name,
      url: siteUrl,
      logo: `${siteUrl}/brand/social/profile-avatar.png`,
      description: brandInfo.bio,
      email: brandInfo.email,
      telephone: brandInfo.phone,
      areaServed: ["Kenya", "International"],
      knowsAbout: [
        "Website design",
        "Website development",
        "Web application development",
        "Responsive web design",
        "Content management systems",
        "After-launch website support",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web development services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${siteUrl}/services/website-development#service`,
              name: "Website Design and Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${siteUrl}/services/web-application-development#service`,
              name: "Custom Web Application Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "After-Launch Website Care",
              url: `${siteUrl}/experience#partnerships`,
            },
          },
        ],
      },
      founder: {
        "@id": `${siteUrl}/#founder`,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: brandInfo.email,
        telephone: brandInfo.phone,
        contactType: "customer service",
        availableLanguage: "English",
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#founder`,
      name: founderInfo.name,
      jobTitle: founderInfo.role,
      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: brandInfo.name,
      description: defaultDescription,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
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
    <html lang="en-KE" className="dark" data-scroll-behavior="smooth">
      <head>
        <link
          rel="preload"
          href="/fonts/bricolage-grotesque-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/instrument-sans-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased bg-background text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <SectionLink href="#main-content" className="skip-link">
          Skip to content
        </SectionLink>
        <Navbar />
        {children}
        <SiteMotion />
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
