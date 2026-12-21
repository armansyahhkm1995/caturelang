import type { MetadataRoute } from "next";
import { PROJECTS, JOB_OPENINGS } from "@/data/content";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://caturelang.com";
  const staticRoutes = [
    "",
    "/about-us",
    "/about-us/company-overview",
    "/about-us/team-structure",
    "/about-us/csr",
    "/about-us/whistleblowing-system",
    "/services",
    "/services/epc",
    "/services/construction",
    "/services/operation-maintenance",
    "/services/investment",
    "/projects",
    "/projects/experiences",
    "/projects/ongoing-projects",
    "/careers",
    "/blog",
    "/contact-us",
    "/terms-of-service",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const careerRoutes = JOB_OPENINGS.map((j) => ({
    url: `${baseUrl}/careers/${j.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogRoutes = BLOG_POSTS.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(b.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...careerRoutes, ...blogRoutes];
}
