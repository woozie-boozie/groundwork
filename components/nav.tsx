"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "Overview" },
  { href: "/system", label: "System" },
  { href: "/studio", label: "Studio" },
  { href: "/adoption", label: "Adoption" },
  { href: "/api-docs", label: "For AI" },
];

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("gw-theme");
    const isDark = saved === "dark";
    setDark(isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    localStorage.setItem("gw-theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      className="gw-btn gw-btn-secondary"
      style={{ padding: "6px 12px", fontSize: 13 }}
      aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
      title="Themes are just tokens — flip to re-skin every component"
    >
      {dark ? "☀ Light" : "☾ Dark"}
    </button>
  );
}

export function Nav() {
  const path = usePathname();
  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-5 h-14 flex items-center gap-5">
        <Link href="/" className="flex items-center gap-2 font-semibold shrink-0">
          <span
            aria-hidden
            className="inline-grid place-items-center w-6 h-6 rounded-md text-[13px]"
            style={{ background: "var(--accent)", color: "var(--accent-fg)" }}
          >
            ▨
          </span>
          <span>Groundwork</span>
        </Link>
        <nav className="flex items-center gap-1 overflow-x-auto scroll-x">
          {LINKS.map((l) => {
            const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 rounded-md text-sm whitespace-nowrap transition-colors"
                style={
                  active
                    ? { background: "var(--accent-soft)", color: "var(--accent-ink)", fontWeight: 500 }
                    : { color: "var(--fg-muted)" }
                }
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
