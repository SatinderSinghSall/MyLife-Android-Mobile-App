import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageSeoOptions): Metadata {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const canonicalUrl = baseUrl
    ? `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`
    : undefined;

  return {
    title,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),

    ...(canonicalUrl
      ? {
          alternates: {
            canonical: canonicalUrl,
          },
        }
      : {}),

    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },

    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      locale: siteConfig.locale,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },

    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}
