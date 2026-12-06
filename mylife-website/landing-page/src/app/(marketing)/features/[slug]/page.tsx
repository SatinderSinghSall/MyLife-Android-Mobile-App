import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FeaturePageLayout } from "@/components/sections/feature-page-layout";
import { featurePages, getFeaturePage } from "@/data/feature-pages";

interface FeatureRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return featurePages.map((feature) => ({
    slug: feature.slug,
  }));
}

export async function generateMetadata({
  params,
}: FeatureRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeaturePage(slug);

  if (!feature) {
    return {
      title: "Feature Not Found | MyLife",
      description: "The requested MyLife feature could not be found.",
    };
  }

  const title = `${feature.title} | MyLife`;
  const description = feature.description;

  return {
    title,
    description,

    alternates: {
      canonical: `/features/${feature.slug}`,
    },

    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: feature.screenshots[0],
          width: 1200,
          height: 1600,
          alt: `${feature.title} in the MyLife Android app`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [feature.screenshots[0]],
    },
  };
}

export default async function FeatureRoute({ params }: FeatureRouteProps) {
  const { slug } = await params;
  const feature = getFeaturePage(slug);

  if (!feature) {
    notFound();
  }

  return <FeaturePageLayout feature={feature} />;
}
