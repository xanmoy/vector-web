"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = resolvedTheme !== "light";
  return <button className="icon-button" type="button" aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} theme` : "Toggle theme"} onClick={() => setTheme(isDark ? "light" : "dark")}>
    {mounted && !isDark ? <Moon size={17}/> : <Sun size={17}/>}
  </button>;
}
