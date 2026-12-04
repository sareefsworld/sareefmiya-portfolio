import type { MetadataRoute } from "next";
import { workPosts } from "@/lib/content";

const baseUrl = "https://sareefmiya.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/work`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/barista`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/terms-conditions`, changeFrequency: "yearly", priority: 0.2 },
  ];

  // webProjects link out to their own live sites, not to a page on this
  // domain, so they don't get a sitemap entry here.
  const workRoutes: MetadataRoute.Sitemap = workPosts.map((post) => ({
    url: `${baseUrl}/work/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...workRoutes];
}
