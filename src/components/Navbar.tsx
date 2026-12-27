"use client";

import Link from "next/link";
import { Coffee, Menu, X, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { PagyxLogo } from "@/components/PagyxLogo";
import { CommandPalette } from "@/components/CommandPalette";
import { ALL_TOOL_ROUTES } from "@/lib/presets";

const QUICK_LINKS = [
  { href: "/tools/merge-pdf", label: "PDF" },
  { href: "/tools/compress-image", label: "Images" },
  { href: "/templates", label: "Templates" },
  { href: "/privacy-check", label: "Privacy Check" },
  { href: "/workflows", label: "Workflows" },
  { href: "/guides", label: "Guides" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <PagyxLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
              <span className="text-xl font-extrabold tracking-tight text-slate-950 leading-none">
                Pag<span className="text-indigo-600">yx</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-0.5">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-50/70 hover:text-indigo-700"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#tools"
                className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-50/70 hover:text-indigo-700"
              >
                All Tools
              </Link>
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="whitespace-nowrap inline-flex w-48 lg:w-56 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-500 transition hover:border-indigo-300 hover:bg-white hover:text-slate-800"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span>Search {ALL_TOOL_ROUTES.length.toLocaleString()}+ tools...</span>
              </span>
              <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/support"
              className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-600"
            >
              <Coffee className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              Support
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Search tools"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#tools"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
            >
              All Tools
            </Link>
            <Link
              href="/support"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Coffee className="h-4 w-4 text-amber-300" />
              Support / Sponsor
            </Link>
          </div>
        )}
      </header>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
