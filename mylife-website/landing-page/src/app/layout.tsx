import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const metadataBase = siteConfig.url ? new URL(siteConfig.url) : undefined;

export const metadata: Metadata = {
  metadataBase,

  verification: {
    google: "CLiuOeX7kVXX7mFQV5wkswIWOEorAvp-yr8K4co_IhE",
  },

  title: {
    default: "MyLife Android App | Your Life, Organized",
    template: "%s | MyLife",
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  authors: [
    {
      name: siteConfig.author,
    },
  ],

  creator: siteConfig.creator,
  publisher: siteConfig.name,
  category: "productivity",

  keywords: [
    "MyLife Android app",
    "personal assistant app",
    "life management app",
    "task management app",
    "reminder app",
    "expense tracker",
    "habit tracker",
    "goal tracking app",
    "personal productivity",
    "Android productivity app",
  ],

  robots: {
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

  ...(siteConfig.url
    ? {
        alternates: {
          canonical: "/",
        },
      }
    : {}),

  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: "MyLife Android App | Your Life, Organized",
    description: siteConfig.description,
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
  },

  twitter: {
    card: "summary_large_image",
    title: "MyLife Android App | Your Life, Organized",
    description: siteConfig.description,
  },

  icons: {
    icon: "/app-images/app-icon/app-icon.png",
    shortcut: "/app-images/app-icon/app-icon.png",
    apple: "/app-images/app-icon/app-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.language}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
