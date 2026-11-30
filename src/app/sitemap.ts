import { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/collections",
    "/custom-carpets",
    "/gallery",
    "/craftsmanship",
    "/contact"
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date("2026-11-30"),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route === "/collections" || route === "/custom-carpets" ? 0.9 : 0.8
  }));
}
