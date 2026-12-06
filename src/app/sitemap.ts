import type { MetadataRoute } from "next";
import { ALL_SERVICE_SLUGS, SERVICE_PAGES } from "@/lib/servicePages";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const serviceEntries: MetadataRoute.Sitemap = ALL_SERVICE_SLUGS.map(
    (slug) => ({
      url: `${SITE_URL}${SERVICE_PAGES[slug].path}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  const infoPages: { path: string; priority: number }[] = [
    { path: "/about-us", priority: 0.7 },
    { path: "/service-areas", priority: 0.8 },
    { path: "/contact-us", priority: 0.8 },
    { path: "/faq", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.4 },
    { path: "/terms-and-conditions", priority: 0.4 },
    { path: "/cancellation-refund-policy", priority: 0.4 },
  ];

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...serviceEntries,
    ...infoPages.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
  ];
}
