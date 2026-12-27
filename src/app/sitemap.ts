import type { MetadataRoute } from "next";
import { ALL_TOOL_ROUTES } from "@/lib/presets";
import { GUIDES } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://pagyx.site";

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/templates`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/privacy-check`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/workflows`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/guides`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/support`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const guideUrls: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const toolUrls: MetadataRoute.Sitemap = ALL_TOOL_ROUTES.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    changeFrequency: "monthly",
    priority: tool.baseSlug ? 0.75 : 0.9,
  }));

  return [...staticPages, ...guideUrls, ...toolUrls];
}
