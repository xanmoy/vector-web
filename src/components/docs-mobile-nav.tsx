"use client";
import { useRouter } from "next/navigation";
import { docs } from "@/lib/site";
export function DocsMobileNav({ current }: { current: string }) {const router=useRouter();return <div className="mobile-doc-select"><label htmlFor="docs-page" className="eyebrow">Documentation navigation</label><select id="docs-page" value={current} onChange={e => router.push(e.target.value)}><option value="/docs">Overview</option>{docs.map(d => <option key={d.slug} value={`/docs/${d.slug}`}>{d.title}</option>)}</select></div>}
