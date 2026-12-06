import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

const staticRoutes = [
  "",
  "/features",
  "/screenshots",
  "/download",

  // Company and project
  "/about",
  "/developer",
  "/project",
  "/technology",
  "/architecture",
  "/roadmap",
  "/changelog",

  // Support
  "/faq",
  "/help",
  "/contact",
  "/feedback",
  "/report-issue",
  "/support",

  // Legal
  "/privacy-policy",
  "/terms",
  "/data-deletion",
  "/cookie-policy",
  "/disclaimer",
  "/licenses",
];

const featureRoutes = [
  "dashboard",
  "tasks",
  "reminders",
  "calendar",
  "finance",
  "goals",
  "habits",
  "notes",
  "journal",
  "documents",
].map((slug) => `/features/${slug}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");

  // Do not publish an invalid sitemap before configuring the real domain.
  if (!baseUrl) {
    return [];
  }

  const allRoutes = [...staticRoutes, ...featureRoutes];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route === "/features"
          ? 0.9
          : route.startsWith("/features/")
            ? 0.8
            : 0.6,
  }));
}
