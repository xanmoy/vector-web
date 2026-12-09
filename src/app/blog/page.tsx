import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { getPosts } from "@/lib/content";
export const metadata: Metadata = { title: "Engineering blog", description: "Notes on the design and development of Vector.", alternates:{canonical:"/blog"} };
export default function Blog(){const posts=getPosts();return <><PageHeader eyebrow="Journal / Engineering" title="Notes from the terminal." description="Design decisions, implementation details and progress from the open-source Vector project."/><section className="shell page-section"><div className="post-list">{posts.map(p=><Link key={p.slug} className="post-link" href={`/blog/${p.slug}`}><span className="meta">{p.date} · {p.readingMinutes} MIN READ · {p.tags.join(" / ")}</span><h2>{p.title} ↗</h2><p>{p.description}</p></Link>)}</div></section></>}
