"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { safeLocal } from "@/lib/utils";

/** Inline script for <head>: applies the saved theme before first paint (dark by default). */
export const themeScript = `(function(){try{var t=localStorage.getItem('hs-theme');if(t==='light'){document.documentElement.setAttribute('data-theme','light')}}catch(e){}})();`;

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    safeLocal("hs-theme", next);
    window.dispatchEvent(new Event("hs-theme"));
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`grid size-9 place-items-center rounded-full border border-line text-fg transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
