import type { Metadata } from "next";
import Link from "next/link";
import { DocsLayout } from "@/components/docs-layout";
import { docs } from "@/lib/site";
export const metadata: Metadata = { title: "Documentation", description: "Build, configure and understand Vector for Linux.", alternates: {canonical:"/docs"} };
const descriptions = ["Launch a shell and work with tabs and windows.", "Build dependencies, compile, install and uninstall.", "Reference for the default keyboard shortcuts.", "Fonts, themes, scrollback and preferences.ini.", "Diagnose build, startup and runtime problems.", "Native implementation, PTY lifecycle and testing."];
export default function Docs() {
  return <DocsLayout current="/docs"><div className="prose"><h1>Documentation</h1><p>Guides for the current GTK4 / Libadwaita / VTE application. Vector is in pre-stable development.</p><dl className="docs-index">{docs.map((d,i) => <div key={d.slug}><dt><Link href={`/docs/${d.slug}`}>{d.title}</Link></dt><dd>{descriptions[i]}</dd></div>)}</dl></div></DocsLayout>;
}
