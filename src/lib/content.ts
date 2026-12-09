import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { docs } from "@/lib/site";

const root = path.join(process.cwd(), "src/content");
export type PostMeta = { slug: string; title: string; description: string; date: string; tags: string[]; author: string; readingMinutes: number };
export function getDoc(slug: string) {
  if (!docs.some((d) => d.slug === slug)) return null;
  const source = fs.readFileSync(path.join(root, "docs", `${slug}.mdx`), "utf8");
  const { content, data } = matter(source);
  return { content, title: String(data.title || slug), description: String(data.description || "") };
}
export function getPosts(): PostMeta[] {
  const dir = path.join(root, "blog");
  return fs.readdirSync(dir).filter((file) => file.endsWith(".mdx")).map((file) => {
    const source = fs.readFileSync(path.join(dir, file), "utf8");
    const { data, content } = matter(source);
    return {
      slug: file.slice(0, -4), title: String(data.title), description: String(data.description),
      date: String(data.date), tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      author: String(data.author || "Tanmoy Ganguly"),
      readingMinutes: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 220)),
    };
  }).sort((a, b) => b.date.localeCompare(a.date));
}
export function getPost(slug: string) {
  if (!getPosts().some((post) => post.slug === slug)) return null;
  const source = fs.readFileSync(path.join(root, "blog", `${slug}.mdx`), "utf8");
  return { ...getPosts().find((post) => post.slug === slug)!, content: matter(source).content };
}

export function getDocsSearchIndex() {
  return docs.map(({slug,title}) => {
    const doc = getDoc(slug);
    const body = (doc?.content ?? "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/[#*`\[\]|]/g, " ")
      .replace(/\s+/g, " ").trim();
    return { slug, title, description: doc?.description ?? "", body };
  });
}
