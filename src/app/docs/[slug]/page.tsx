import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs-layout";
import { MdxContent } from "@/components/mdx-content";
import { getDoc } from "@/lib/content";
import { docs, site } from "@/lib/site";
export function generateStaticParams(){return docs.map(d=>({slug:d.slug}));}
export async function generateMetadata({params}: {params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const doc=getDoc(slug);return doc?{title:doc.title,description:doc.description,alternates:{canonical:`/docs/${slug}`}}:{};}
export default async function DocumentPage({params}: {params:Promise<{slug:string}>}) {const {slug}=await params;const doc=getDoc(slug);if(!doc)notFound();const headings=Array.from(doc.content.matchAll(/^## (.+)$/gm)).map(m=>({label:m[1],id:m[1].toLowerCase().replace(/[^a-z0-9 -]/g,"").trim().replace(/\s+/g,"-")})); const i=docs.findIndex(d=>d.slug===slug);return <DocsLayout current={`/docs/${slug}`} headings={headings}><div className="breadcrumb"><Link href="/docs">DOCUMENTATION</Link> / {doc.title.toUpperCase()}</div><MdxContent source={doc.content}/><div className="docs-nav"><span>{i>0&&<Link href={`/docs/${docs[i-1].slug}`}>← {docs[i-1].title}</Link>}</span><span>{i<docs.length-1&&<Link href={`/docs/${docs[i+1].slug}`}>{docs[i+1].title} →</Link>}</span></div><p style={{marginTop:34,fontSize:12}}><a className="accent" target="_blank" rel="noopener noreferrer" href={`${site.websiteRepo}/edit/main/src/content/docs/${slug}.mdx`}>Edit this page on GitHub ↗</a></p></DocsLayout>}
