import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getRepository } from "@/lib/github";
import { site } from "@/lib/site";
import "./globals.css";
const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Vector — Open-source Linux terminal", template: "%s — Vector" },
  description: "Vector is an open-source Linux terminal emulator built with GTK4, Libadwaita and VTE.",
  alternates: { canonical: "/" },
  icons: { icon: "/branding/vector.png", apple: "/branding/vector.png" },
  openGraph: { title: "Vector — Open-source Linux terminal", description: site.description, type: "website", url: site.url, siteName: "Vector", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "Vector — Open-source Linux terminal", description: site.description, images: ["/opengraph-image"] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#101012" };
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const repo = await getRepository();
  return <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}><body><ThemeProvider><a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3">Skip to main content</a><Header stars={repo?.stargazers_count ?? null}/><main id="main">{children}</main><Footer/></ThemeProvider></body></html>;
}
