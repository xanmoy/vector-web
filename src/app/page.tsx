import type { Metadata } from "next";
import Link from "next/link";
import { Github, Keyboard, Layers, Search, Settings, ShieldCheck, TerminalSquare } from "lucide-react";
import { TerminalDemo } from "@/components/terminal-demo";
import { CopyCommand } from "@/components/copy-command";
import { fedoraInstall, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const features = [
  { icon: TerminalSquare, title: "Native shell sessions", description: "VTE terminal emulation and real PTYs run your configured shell and CLI tools." },
  { icon: Layers, title: "Tabs and windows", description: "Compact tabs, multiple windows and working-directory inheritance for local sessions." },
  { icon: Search, title: "Search and scrollback", description: "Search the active terminal and retain 50,000 lines by default (100–200,000 configurable)." },
  { icon: Keyboard, title: "Keyboard and clipboard", description: "Shortcuts for tab navigation, font zoom, copy, paste and terminal actions." },
  { icon: Settings, title: "Persistent preferences", description: "Dedicated Settings tab for fonts, themes, history and cursor shape; saved to preferences.ini." },
  { icon: ShieldCheck, title: "Session lifecycle", description: "Bounded shell startup and confirmation before closing live terminals." },
];

const stack = [
  ["Application", "C / GTK4 / Libadwaita"],
  ["Terminal", "VTE 2.91 / PTY"],
  ["Build", "Meson / Ninja"],
  ["CI targets", "Fedora / Ubuntu 24.04"],
  ["Backend smoke tests", "X11 / headless Wayland"],
  ["License", "GPL-3.0-or-later"],
] as const;

export default function Home() {
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Vector",
    description: site.description,
    operatingSystem: "Linux",
    applicationCategory: "DeveloperApplication",
    url: site.url,
    license: `${site.repo}/blob/main/LICENSE`,
    softwareVersion: "0.1.0",
    author: { "@type": "Person", name: "Tanmoy Ganguly", url: "https://www.xanmoy.dev" },
  }).replace(/</g, "\\u003c");

  return (
    <div className="home-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />

      <section className="hero shell">
        <div className="eyebrow"><span className="status-dot" /> Open source · Linux</div>
        <h1>Native Linux terminal.</h1>
        <p className="hero-desc">A GTK4 and VTE-based terminal emulator for software development, data engineering and infrastructure workflows.</p>
        <div className="button-row">
          <Link className="btn btn-primary" href="/download">Build from source</Link>
          <a className="btn" href={site.repo} target="_blank" rel="noopener noreferrer"><Github size={16} /> View on GitHub</a>
        </div>
        <div className="hero-note">v0.1.0 · Source build · Pre-stable</div>
        <TerminalDemo />
      </section>

      <section className="section" id="features">
        <div className="shell">
          <div className="section-intro">
            <h2>Terminal capabilities</h2>
            <p>Implemented in the current native application.</p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <div className="feature-item" key={title}>
                <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <div className="home-inline-links">
            <Link href="/docs/getting-started">Getting started</Link>
            <Link href="/docs/configuration">Configuration</Link>
            <Link href="/docs/shortcuts">Keyboard shortcuts</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell two-columns home-engineering">
          <div>
            <h2>Native architecture</h2>
            <dl className="home-stack">
              {stack.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <p className="home-detail">The Rust/WGPU experiment in the repository is not the renderer used by the native app. CI smoke tests do not establish full desktop compatibility.</p>
            <div className="home-inline-links">
              <Link href="/docs/architecture">Architecture</Link>
              <a href={`${site.repo}/actions`} target="_blank" rel="noopener noreferrer">CI results</a>
              <Link href="/roadmap">Roadmap</Link>
            </div>
          </div>
          <div>
            <h2>Build and run</h2>
            <p>Start with Fedora or Ubuntu 24.04. Vector is currently distributed as source.</p>
            <CopyCommand command={fedoraInstall} label="FEDORA / BASH" />
            <div className="home-inline-links">
              <Link href="/docs/installation">Ubuntu &amp; installation guide</Link>
              <Link href="/changelog">Changelog</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
