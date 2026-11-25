import type { MetadataRoute } from "next";
import { profile, projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: profile.site, lastModified: now, priority: 1 },
    ...projects.map((p) => ({ url: `${profile.site}/projects/${p.id}`, lastModified: now, priority: 0.8 })),
  ];
}
