import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { solutions } from "@/lib/solutions";

const LAST_MODIFIED = new Date("2026-12-07");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  });

  return [
    page("", 1),
    page("/soluciones", 0.9),
    ...solutions.map((s) => page(`/soluciones/${s.slug}`, 0.9)),
    page("/nosotros", 0.6),
    page("/contacto", 0.7),
    page("/privacidad", 0.2, "yearly"),
    page("/terminos", 0.2, "yearly"),
    page("/cookies", 0.2, "yearly"),
  ];
}
