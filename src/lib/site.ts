export const site = {
  name: "Vector",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vector.xanmoy.dev",
  repo: "https://github.com/xanmoy/vector",
  websiteRepo: "https://github.com/xanmoy/vector-web",
  author: "Tanmoy Ganguly",
  description: "A thoughtfully designed native Linux terminal for people who live on the command line.",
  license: "GPL-3.0-or-later",
} as const;

export const fedoraInstall = `sudo dnf install git gcc meson ninja-build \\\n  pkgconf-pkg-config gtk4-devel \\\n  libadwaita-devel vte291-gtk4-devel

git clone https://github.com/xanmoy/vector.git
cd vector
meson setup build-native native
meson compile -C build-native
./build-native/vector`;

export const ubuntuInstall = `sudo apt-get update
sudo apt-get install -y build-essential meson ninja-build pkg-config \\
  libgtk-4-dev libadwaita-1-dev libvte-2.91-gtk4-dev

git clone https://github.com/xanmoy/vector.git
cd vector
meson setup build-native native
meson compile -C build-native
./build-native/vector`;

export const nav = [
  { label: "Features", href: "/#features" },
  { label: "Download", href: "/download" },
  { label: "Documentation", href: "/docs" },
  { label: "Changelog", href: "/changelog" },
  { label: "Roadmap", href: "/roadmap" },
];

export const docs = [
  { slug: "getting-started", title: "Getting started" },
  { slug: "installation", title: "Installation" },
  { slug: "shortcuts", title: "Keyboard shortcuts" },
  { slug: "configuration", title: "Configuration" },
  { slug: "troubleshooting", title: "Troubleshooting" },
  { slug: "architecture", title: "Architecture" },
];
