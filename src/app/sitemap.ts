import type { MetadataRoute } from "next";
import { site, docs } from "@/lib/site";
import { getPosts } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap { const routes = ["", "/download", "/docs", "/changelog", "/roadmap", "/blog", "/contribute", "/about", "/privacy", ...docs.map(d => `/docs/${d.slug}`), ...getPosts().map(p => `/blog/${p.slug}`)]; return routes.map(route => ({ url: `${site.url}${route}`, changeFrequency: "monthly", priority: route === "" ? 1 : .7 })); }
