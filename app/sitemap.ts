import type { MetadataRoute } from "next";
import { SITE_URL, SUBPAGES } from "./data/subpages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const subpageEntries: MetadataRoute.Sitemap = SUBPAGES.map((page) => ({
    url: `${SITE_URL}/${page.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...subpageEntries,
  ];
}
