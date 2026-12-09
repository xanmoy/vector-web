import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/mdx-content";
import { getPost, getPosts } from "@/lib/content";

export function generateStaticParams() {
  return getPosts().map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? {
    title: post.title, description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, authors: [post.author] },
  } : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = getPosts().filter(p => p.slug !== slug).slice(0, 2);
  const headings = Array.from(post.content.matchAll(/^## (.+)$/gm)).map(m => ({
    label: m[1], id: m[1].toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/\s+/g, "-"),
  }));
  return <div className="shell page-section">
    <div className="article-layout">
      <article>
        <Link className="eyebrow" href="/blog">← ENGINEERING BLOG</Link>
        <div className="muted mono" style={{ fontSize: 12, margin: "22px 0" }}>{post.date} · {post.readingMinutes} min read · {post.author}</div>
        <div className="article-tags">{post.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <MdxContent source={post.content} />
        {related.length > 0 && <section aria-label="Related articles"><h2>Continue reading</h2><div className="post-list">{related.map(p => <Link className="post-link" key={p.slug} href={`/blog/${p.slug}`}><h3>{p.title} →</h3><p>{p.description}</p></Link>)}</div></section>}
      </article>
      {headings.length > 0 && <aside className="article-toc" aria-label="On this page"><h2>On this page</h2>{headings.map(h => <a key={h.id} href={`#${h.id}`}>{h.label}</a>)}</aside>}
    </div>
  </div>;
}
