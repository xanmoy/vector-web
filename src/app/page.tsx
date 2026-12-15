import type { Metadata } from "next";
import Link from "next/link";
import { Github } from "lucide-react";
import { CopyCommand } from "@/components/copy-command";
import { fedoraInstall, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const capabilities = [
  ["Sessions", "Real PTYs, your configured shell, multiple windows and tabs with working-directory inheritance."],
  ["Scrollback", "Find in the active terminal; 50,000 lines by default, configurable up to 200,000."],
  ["Input", "Keyboard shortcuts, mouse selection, clipboard actions and font zoom."],
  ["Settings", "Persistent font, light/dark theme, history and cursor preferences in a dedicated Settings tab."],
  ["Lifecycle", "30-second shell startup timeout and confirmation before closing live sessions."],
] as const;

const stack = [
  ["Interface", "C, GTK4, Libadwaita"],
  ["Emulation", "VTE 2.91 (GTK4), PTY"],
  ["Build system", "Meson, Ninja"],
  ["CI", "Fedora, Ubuntu 24.04"],
  ["Smoke tests", "X11, headless Wayland"],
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
    <div className="home-page shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />

      <div className="home-intro">
        <div className="home-summary">
          <h1>A native terminal<br className="home-title-break" /> for Linux.</h1>
          <p className="home-lead">Vector is a graphical terminal emulator built with GTK4, Libadwaita and VTE. It runs your shell in a native Linux application with tabs, search and persistent preferences.</p>
          <p className="home-version"><span>v0.1.0</span><span>Pre-stable</span><a href={`${site.repo}/blob/main/LICENSE`}>GPL-3.0+</a></p>
          <div className="button-row">
            <Link className="btn btn-primary" href="/download">Build from source</Link>
            <a className="btn" href={site.repo} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>
          </div>
        </div>

        <section className="home-build" aria-labelledby="build-title">
          <h2 id="build-title">Build on Fedora</h2>
          <CopyCommand command={fedoraInstall} label="bash" />
          <p>Ubuntu 24.04 builds are also covered by CI. <Link href="/docs/installation">Installation instructions</Link>.</p>
        </section>
      </div>

      <div className="home-reference">
        <section id="features" aria-labelledby="features-title">
          <h2 id="features-title">Features</h2>
          <dl className="home-features">
            {capabilities.map(([label, description]) => (
              <div key={label}><dt>{label}</dt><dd>{description}</dd></div>
            ))}
          </dl>
          <p className="home-links"><Link href="/docs/configuration">Configuration</Link><Link href="/docs/shortcuts">Keyboard shortcuts</Link></p>
        </section>

        <section aria-labelledby="implementation-title">
          <h2 id="implementation-title">Implementation</h2>
          <dl className="home-stack">
            {stack.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p className="home-note">Rust/WGPU remains a separate experimental engine; it is not the renderer used by the native app. Desktop compatibility testing is ongoing.</p>
          <p className="home-links"><Link href="/docs/architecture">Architecture</Link><a href={`${site.repo}/actions`} target="_blank" rel="noopener noreferrer">CI results</a><Link href="/roadmap">Roadmap</Link></p>
        </section>
      </div>
    </div>
  );
}
