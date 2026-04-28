import type { MetadataRoute } from "next";
import { getLastUpdated } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: getLastUpdated(),
      changeFrequency: "yearly",
      priority: 1,
    },
  ];
}
