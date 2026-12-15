"use client";
import Image from "next/image";
import Link from "next/link";
import { Github, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { nav } from "@/lib/site";
export function Header({ stars }: { stars: number | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header"><div className="shell header-inner">
    <Link href="/" className="brand" onClick={() => setOpen(false)}><Image src="/branding/vector.png" width={31} height={31} alt="" /><span>vector<span className="brand-period">.</span></span></Link>
    <nav className="desktop-links" aria-label="Primary navigation">{nav.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}</nav>
    <div className="header-actions"><a className="github-link" href="https://github.com/xanmoy/vector" target="_blank" rel="noopener noreferrer" aria-label="Vector on GitHub"><Github size={18}/>{stars !== null && <span className="star-count">{stars.toLocaleString()}</span>}</a><ThemeToggle/><button className="icon-button menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button></div>
  </div>{open && <nav className="mobile-links" id="mobile-nav" aria-label="Mobile navigation">{nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link href="/contribute" onClick={() => setOpen(false)}>Contribute</Link></nav>}</header>;
}
