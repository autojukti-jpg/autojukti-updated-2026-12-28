import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { services, site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number, "weekly" | "monthly"][] = [
    ["", 1, "weekly"], ["/services", 0.9, "monthly"], ["/work", 0.8, "monthly"],
    ["/portfolio", 0.8, "monthly"], ["/about", 0.7, "monthly"], ["/blog", 0.9, "weekly"],
    ["/pricing", 0.8, "monthly"], ["/contact", 0.7, "monthly"], ["/faq", 0.7, "monthly"],
    ["/privacy", 0.3, "monthly"], ["/terms", 0.3, "monthly"],
  ];
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: site.url + p, lastModified: "2026-12-28", changeFrequency, priority })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: "2026-12-28", changeFrequency: "monthly" as const, priority: 0.9 })),
    ...getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
