import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://siyolang.org/sitemap.xml", host: "https://siyolang.org" };
}
