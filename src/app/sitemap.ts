import type { MetadataRoute } from "next";
import { BLOG_POSTS, SITE_URL } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/images/og-dk-teknik.jpg`,
        `${SITE_URL}/images/hero-bg.webp`,
        `${SITE_URL}/images/kurn-r150.webp`,
        `${SITE_URL}/images/earth-tester-068.webp`,
      ],
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${SITE_URL}/images/og-dk-teknik.jpg`],
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: post.regionGroup === "panduan" ? 0.9 : 0.85,
    images: [`${SITE_URL}${post.coverImage}`],
  }));

  return [...staticRoutes, ...blogRoutes];
}
