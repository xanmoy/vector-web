"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return <button className="icon-button" aria-label={mounted ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme` : "Toggle theme"} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} type="button">{mounted && resolvedTheme === "light" ? <Moon size={17} /> : <Sun size={17} />}</button>;
}
