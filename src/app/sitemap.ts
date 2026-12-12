import type { MetadataRoute } from "next";
import { news } from "@/data/news";
import { site } from "@/data/site";

const routes = ["", "/about", "/vision", "/news", "/events", "/projects", "/gallery", "/contact", "/complaints", "/meetings", "/survey"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = routes.map((r) => ({
    url: `${site.url}${r}`,
    changeFrequency: r === "" ? ("weekly" as const) : ("monthly" as const),
    priority: r === "" ? 1 : 0.7,
  }));
  const newsRoutes = news.map((n) => ({
    url: `${site.url}/news/${n.slug}`,
    lastModified: new Date(n.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...staticRoutes, ...newsRoutes];
}
