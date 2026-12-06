import type { Metadata } from "next";
import { SERVICE_PAGES, type ServiceSlug } from "@/lib/servicePages";
import { SITE_URL } from "@/lib/site";

export function buildServiceMetadata(slug: ServiceSlug): Metadata {
  const page = SERVICE_PAGES[slug];
  const canonicalUrl = `${SITE_URL}${page.path}`;

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: canonicalUrl,
      siteName: "Perfect Appliance Repair",
      type: "website",
      images: [
        {
          url: `${SITE_URL}${page.heroImage}`,
          alt: page.heroImageAlt,
        },
      ],
    },
  };
}
