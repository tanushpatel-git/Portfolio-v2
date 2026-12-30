import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { projectImages } from "../src/component/projectData.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = (process.env.VITE_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const lastModified = new Date().toISOString();

const staticRoutes = [
  { path: "/", priority: "1.0" },
  { path: "/about", priority: "0.8" },
  { path: "/projects", priority: "0.8" },
  { path: "/experience", priority: "0.7" },
  { path: "/contact", priority: "0.7" },
  { path: "/setting", priority: "0.3" },
];

const projectRoutes = projectImages.map((project) => ({
  path: `/project/${project.slug}`,
  priority: "0.6",
}));

const urls = [...staticRoutes, ...projectRoutes]
  .map(
    ({ path, priority }) =>
      `  <url>\n    <loc>${siteUrl}${path}</loc>\n    <lastmod>${lastModified}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

writeFileSync(join(root, "public/sitemap.xml"), sitemap, "utf8");
writeFileSync(join(root, "public/robots.txt"), robots, "utf8");
