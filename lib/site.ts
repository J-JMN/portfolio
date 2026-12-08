import type { Metadata } from "next";

export const siteUrl = "https://intavor.co.ke";

export const defaultDescription =
  "INTAVOR is a founder-led web development studio in Nairobi. Work directly with Joseph Mburu to design and build your website or custom web application.";

export const openGraphSite = {
  siteName: "INTAVOR",
  locale: "en_KE",
} as const;

export const socialImage = {
  url: "/brand/social/intavor-preview.jpg",
  width: 1200,
  height: 630,
  alt: "INTAVOR. Websites and web applications. Founder-led web studio in Nairobi.",
} as const;

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadata): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | INTAVOR`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      ...openGraphSite,
      title: socialTitle,
      description,
      url: path,
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}
