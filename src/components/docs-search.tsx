"use client";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { docs } from "@/lib/site";
export function DocsSearch() {const [query,setQuery] = useState(""); const filtered = docs.filter(d => `${d.title} ${d.slug.replaceAll("-", " ")}`.toLowerCase().includes(query.toLowerCase())); return <div><label className="search-field"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search documentation…" aria-label="Search documentation" /></label>{query.trim() && <div className="search-results" role="status">{filtered.length ? filtered.map(d => <Link key={d.slug} href={`/docs/${d.slug}`} onClick={() => setQuery("")}>{d.title}</Link>) : <div style={{padding:12,fontSize:12}}>No matching titles</div>}</div>}</div>}
