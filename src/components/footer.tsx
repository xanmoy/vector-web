import Image from "next/image";
import Link from "next/link";
const groups = [
  { title: "Product", links: [["Features", "/#features"], ["Download", "/download"], ["Changelog", "/changelog"], ["Roadmap", "/roadmap"]] },
  { title: "Resources", links: [["Documentation", "/docs"], ["Shortcuts", "/docs/shortcuts"], ["Architecture", "/docs/architecture"], ["Troubleshooting", "/docs/troubleshooting"], ["Blog", "/blog"]] },
  { title: "Community", links: [["GitHub", "https://github.com/xanmoy/vector"], ["Issues", "https://github.com/xanmoy/vector/issues"], ["Contribute", "/contribute"]] },
  { title: "Project", links: [["About", "/about"], ["License", "https://github.com/xanmoy/vector/blob/main/LICENSE"], ["Privacy", "/privacy"]] },
];
export function Footer() { return <footer className="site-footer"><div className="shell footer-top"><div className="footer-intro"><div className="footer-brand"><Image src="/branding/vector.png" width={28} height={28} alt=""/><strong>vector<span className="brand-period">.</span></strong></div><p>A native Linux terminal for people who live on the command line.</p><span className="mono tiny">OPEN SOURCE · GPL-3.0+</span></div><div className="footer-groups">{groups.map((group) => <div key={group.title}><h3>{group.title}</h3>{group.links.map(([label, href]) => href.startsWith("http") ? <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a> : <Link key={href} href={href}>{label}</Link>)}</div>)}</div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Vector. Built in the open.</span><span>Made by <a href="https://www.xanmoy.dev" target="_blank" rel="noopener noreferrer">Tanmoy Ganguly</a></span></div></footer> }
