import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="project-footer">
      <div className="shell project-footer-inner">
        <span>Vector · <a href={`${site.repo}/blob/main/LICENSE`}>GPL-3.0-or-later</a> · Maintained by <a href="https://www.xanmoy.dev">{site.author}</a></span>
        <nav aria-label="Footer navigation">
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/blog">Journal</Link>
          <Link href="/roadmap">Roadmap</Link>
          <a href={site.websiteRepo}>Website source</a>
        </nav>
      </div>
    </footer>
  );
}
