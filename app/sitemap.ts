import type { MetadataRoute } from "next";

const base = "https://miny.ro";

const routes = [
  "",
  "/despre",
  "/solutii/smart-home",
  "/solutii/industrial",
  "/solutii/horeca",
  "/solutii/it-retelistica",
  "/solutii/fotovoltaice",
  "/portofoliu",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
