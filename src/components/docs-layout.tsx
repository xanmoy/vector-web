import Link from "next/link";
import type { ReactNode } from "react";
import { docs } from "@/lib/site";
import { DocsSearch } from "./docs-search";
import { getDocsSearchIndex } from "@/lib/content";
import { DocsMobileNav } from "./docs-mobile-nav";
export function DocsLayout({ children, current, headings = [] }: {children:ReactNode;current:string;headings?:{id:string;label:string}[]}) {return <div className="shell docs-layout"><aside className="docs-sidebar"><DocsSearch index={getDocsSearchIndex()}/><h2>Documentation</h2><Link href="/docs" aria-current={current==="/docs"?"page":undefined}>Overview</Link>{docs.map(d => <Link key={d.slug} href={`/docs/${d.slug}`} aria-current={current===`/docs/${d.slug}`?"page":undefined}>{d.title}</Link>)}</aside><div className="docs-main"><DocsMobileNav current={current}/>{children}</div><aside className="toc" aria-label="On this page"><h2>On this page</h2>{headings.map(h => <a href={`#${h.id}`} key={h.id}>{h.label}</a>)}</aside></div>}
