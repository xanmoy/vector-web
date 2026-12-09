import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/mdx-content";
import { getPost, getPosts } from "@/lib/content";
export function generateStaticParams(){return getPosts().map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const post=getPost(slug);return post?{title:post.title,description:post.description,alternates:{canonical:`/blog/${slug}`},openGraph:{type:"article",publishedTime:post.date,authors:[post.author]}}:{};}
export default async function Article({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;const post=getPost(slug);if(!post)notFound();const related=getPosts().filter(p=>p.slug!==slug).slice(0,2);return <div className="shell page-section" style={{maxWidth:830}}><Link className="eyebrow" href="/blog">← ENGINEERING BLOG</Link><div className="muted mono" style={{fontSize:12,margin:"22px 0"}}>{post.date} · {post.readingMinutes} min read · {post.author}</div><MdxContent source={post.content}/><div className="docs-nav">{related.map(p=><Link key={p.slug} href={`/blog/${p.slug}`}>Read next: {p.title} →</Link>)}</div></div>}
