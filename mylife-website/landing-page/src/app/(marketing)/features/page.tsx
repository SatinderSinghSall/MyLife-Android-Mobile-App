import type { Metadata } from "next";

import { FeaturesPageContent } from "@/components/sections/features-page-content";

export const metadata: Metadata = {
  title: "Explore MyLife Features",
  description:
    "Explore the MyLife Android app, its productivity modules, backend services, APIs, and product website.",
  alternates: {
    canonical: "/features",
  },
  openGraph: {
    title: "MyLife Features | Your Personal Assistant",
    description:
      "Discover the Android app, backend services, and tools that bring MyLife together.",
    type: "website",
  },
};

export default function FeaturesPage() {
  return <FeaturesPageContent />;
}
