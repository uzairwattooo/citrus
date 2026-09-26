import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/projects";
import { siteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services/web-development",
    "/services/ai-automation",
    "/services/ui-ux",
    "/work",
    "/orders",
    "/about",
    "/contact",
  ];
  return [...pages, ...projects.map((project) => `/work/${project.slug}`)].map(
    (path) => ({
      url: siteUrl(path),
      changeFrequency: path === "" ? "monthly" : "yearly",
      priority: path === "" ? 1 : path === "/work" ? 0.8 : 0.6,
    }),
  );
}
