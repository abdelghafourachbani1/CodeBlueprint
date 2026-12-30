
import type { MetadataRoute } from "next";
import { getAllPatterns } from "@/lib/patterns";

const BASE_URL = "https://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified,
    },
    {
      url: `${BASE_URL}/patterns`,
      lastModified,
    },
    {
      url: `${BASE_URL}/patterns/creational`,
      lastModified,
    },
    {
      url: `${BASE_URL}/patterns/structural`,
      lastModified,
    },
    {
      url: `${BASE_URL}/patterns/behavioral`,
      lastModified,
    },
  ];

  const coursePages: MetadataRoute.Sitemap = getAllPatterns().map(
    (pattern) => ({
      url: `${BASE_URL}/patterns/${pattern.category}/${pattern.slug}`,
      lastModified,
    })
  );

  return [...staticPages, ...coursePages];
}
