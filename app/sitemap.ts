import type { MetadataRoute } from "next";
import { deepDives, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...deepDives.map((d) => ({
      url: `${siteUrl}/work/${d.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/showcase`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/checklist`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/brands`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/cerebral-palsy`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/lab`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/town`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/chat`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];
}
