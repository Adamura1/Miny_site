import type { MetadataRoute } from "next";

const base = "https://miny.ro";

const routes = [
  "",
  "/automatizari",
  "/automatizari/despre",
  "/automatizari/solutii/smart-home",
  "/automatizari/solutii/industrial",
  "/automatizari/solutii/horeca",
  "/automatizari/solutii/it-retelistica",
  "/automatizari/solutii/fotovoltaice",
  "/automatizari/portofoliu",
  "/automatizari/contact",
  "/design",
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
