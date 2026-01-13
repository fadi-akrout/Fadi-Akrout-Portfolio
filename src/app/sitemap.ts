import { getPosts } from "@/utils/utils";
import { baseURL, routes as routesConfig } from "@/resources";

export default async function sitemap() {
  const blogs = routesConfig["/blog"]
    ? getPosts(["src", "app", "blog", "posts"]).map((post) => ({
        url: `${baseURL}/blog/${post.slug}`,
        lastModified: post.metadata.publishedAt,
      }))
    : [];

  const excludedSlugs = new Set([
    "automate-design-handovers-with-a-figma-to-code-pipeline",
    "building-once-ui-a-customizable-design-system",
    "simple-portfolio-builder",
  ]);

  const works = getPosts(["src", "app", "work", "projects"]) 
    .filter((post) => !excludedSlugs.has(post.slug))
    .map((post) => ({
      url: `${baseURL}/work/${post.slug}`,
      lastModified: post.metadata.publishedAt,
    }));

  const activeRoutes = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig],
  );

  const routes = activeRoutes.map((route) => ({
    url: `${baseURL}${route !== "/" ? route : ""}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  return [...routes, ...blogs, ...works];
}
