import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://siyolang.org/", lastModified: new Date("2026-08-24"), changeFrequency: "monthly", priority: 1 }];
}
