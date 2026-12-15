import type { Metadata } from "next";
import Link from "next/link";
import { CopyCommand } from "@/components/copy-command";
import { fedoraInstall, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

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
    author: { "@type": "Person", name: site.author, url: "https://www.xanmoy.dev" },
  }).replace(/</g, "\\u003c");

  return (
    <div className="shell project-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <article className="project-readme">
        <header className="project-heading">
          <h1>Vector</h1>
          <p className="project-subtitle">An open-source terminal emulator for Linux.</p>
          <p>Vector uses GTK4, Libadwaita and VTE to run your shell in a native desktop application. The native frontend is written in C and built with Meson and Ninja.</p>
        </header>

        <section id="quick-start">
          <h2>Quick start</h2>
          <p>Build from source on Fedora:</p>
          <CopyCommand command={fedoraInstall} label="bash" />
          <p>For Ubuntu 24.04 and other distributions, see the <Link href="/docs/installation">installation guide</Link>.</p>
        </section>

        <section id="features">
          <h2>Features</h2>
          <ul>
            <li>Real PTY sessions, tabs, multiple windows and local working-directory inheritance.</li>
            <li>Searchable scrollback (50,000 lines by default, configurable up to 200,000).</li>
            <li>Keyboard shortcuts, clipboard operations, font zoom and persistent preferences.</li>
            <li>Dedicated Settings tab and close confirmation for live shells.</li>
          </ul>
          <p><Link href="/docs/shortcuts">Keyboard shortcuts</Link> · <Link href="/docs/configuration">Configuration</Link> · <Link href="/docs/architecture">Architecture</Link></p>
        </section>

        <section id="development">
          <h2>Development</h2>
          <p>Native CI covers Fedora and Ubuntu 24.04, with X11 and headless Wayland smoke tests. Interactive desktop validation is ongoing. The experimental Rust/WGPU engine is not the renderer used by the native app.</p>
          <p>Bug reports and patches are welcome. Include your distribution, desktop environment and reproduction steps when opening an issue.</p>
          <p><a href={`${site.repo}/issues`}>Report an issue</a> · <Link href="/contribute">Contributing</Link> · <Link href="/roadmap">Roadmap</Link></p>
        </section>
      </article>

      <aside className="project-sidebar" aria-label="Project information">
        <div className="project-repo">
          <a href={site.repo}>xanmoy/vector</a>
          <span>Native terminal emulator</span>
        </div>
        <dl className="project-facts">
          <div><dt>Source version</dt><dd>0.1.0</dd></div>
          <div><dt>Status</dt><dd>Pre-stable</dd></div>
          <div><dt>Platform</dt><dd>Linux</dd></div>
          <div><dt>License</dt><dd><a href={`${site.repo}/blob/main/LICENSE`}>GPL-3.0+</a></dd></div>
        </dl>
        <nav aria-label="Project links" className="project-links">
          <h2>Repository</h2>
          <a href={site.repo}>Source code</a>
          <a href={`${site.repo}/commits/main`}>Commit history</a>
          <a href={`${site.repo}/releases`}>Releases</a>
          <a href={`${site.repo}/issues`}>Issue tracker</a>
          <a href={`${site.repo}/pulls`}>Pull requests</a>
          <a href={`${site.repo}/actions`}>CI builds</a>
          <h2>Documentation</h2>
          <Link href="/docs">User guide</Link>
          <Link href="/blog">Development journal</Link>
          <Link href="/changelog">Changelog</Link>
        </nav>
      </aside>
    </div>
  );
}
