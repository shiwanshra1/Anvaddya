import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

/** Change this when page content really changes: search engines ignore dates that are not accurate. */
const updated = "2026-12-24";

/** Generated from the page registry so sitemap.xml always matches real, indexable routes. */
export default function sitemap(): MetadataRoute.Sitemap {
  const legal = new Set(["/privacy", "/terms"]);
  return [
    { url: `${site.url}/`, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    ...Object.values(pages).map((p) => ({
      url: `${site.url}${p.href}`,
      lastModified: updated,
      changeFrequency: (legal.has(p.href) ? "yearly" : "monthly") as "yearly" | "monthly",
      priority: p.href === "/contact" ? 0.9 : legal.has(p.href) ? 0.3 : 0.7,
    })),
  ];
}
