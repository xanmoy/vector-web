import type { Metadata } from "next";
import Link from "next/link";
import { DocsLayout } from "@/components/docs-layout";
import { docs } from "@/lib/site";
export const metadata: Metadata = { title: "Documentation", description: "Build, configure and understand Vector for Linux.", alternates: {canonical:"/docs"} };
export default function Docs(){return <DocsLayout current="/docs"><div className="breadcrumb">DOCUMENTATION / OVERVIEW</div><div className="prose"><h1>Documentation</h1><p>Welcome to Vector, the open-source native Linux terminal. These guides document the current GTK4/Libadwaita/VTE application. Vector is still in pre-stable development.</p><div className="notice">Fedora is the primary development target. Instructions for other distributions may require adjustments.</div></div><div className="simple-grid">{docs.map(d => <Link href={`/docs/${d.slug}`} className="info-card" key={d.slug}><h3>{d.title} →</h3><p>Explore the {d.title.toLowerCase()} guide.</p></Link>)}</div></DocsLayout>}
