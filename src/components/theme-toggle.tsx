"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      className="theme-toggle grid size-10 shrink-0 place-items-center rounded-control hover:bg-quiet"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <span className="light-only">
        <Moon size={18} aria-hidden />
        <span className="sr-only">Switch to dark mode</span>
      </span>
      <span className="dark-only">
        <Sun size={18} aria-hidden />
        <span className="sr-only">Switch to light mode</span>
      </span>
    </button>
  );
}
