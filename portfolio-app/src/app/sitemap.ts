import { MetadataRoute } from "next";
import { getSafeProjects } from "@/lib/db";

// Rebuild at most hourly so new projects appear without a redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://growthsite.in";

  // Static site routes
  const routes = ["", "/services", "/projects", "/demos", "/about", "/contact", "/privacy-policy", "/terms"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic project routes
  try {
    // Same visibility rules as the public site (published + not hidden).
    const projects = await getSafeProjects();

    const projectRoutes = projects.map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      lastModified: new Date(p.updatedAt).toISOString(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    }));

    return [...routes, ...projectRoutes];
  } catch (error) {
    console.warn("Failed to generate dynamic project sitemap routes:", error);
    return routes;
  }
}
