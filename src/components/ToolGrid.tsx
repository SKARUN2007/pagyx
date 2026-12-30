"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search, X, ChevronDown, ChevronUp, Star, Clock } from "lucide-react";
import { TOOL_CATEGORIES, ToolCategory, ToolMeta } from "@/lib/tools";
import { ALL_TOOL_ROUTES } from "@/lib/presets";
import { ToolIcon } from "@/components/ToolLayout";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  FAVORITES_KEY,
  RECENTS_KEY,
  readSlugList,
  writeSlugList,
} from "@/components/RecentToolTracker";

const INITIAL_VISIBLE = 24;
const LOAD_STEP = 48;

// Precomputed once at module load for instant 0ms search & category switching
const TOOLS_BY_SLUG = new Map<string, ToolMeta>(
  ALL_TOOL_ROUTES.map((t) => [t.slug, t])
);
const CATEGORY_COUNTS: Record<string, number> = { all: ALL_TOOL_ROUTES.length };
for (const t of ALL_TOOL_ROUTES) {
  CATEGORY_COUNTS[t.category] = (CATEGORY_COUNTS[t.category] || 0) + 1;
}

export function ToolGrid() {
  const [active, setActive] = useState<"all" | ToolCategory>("all");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recents, setRecents] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(readSlugList(FAVORITES_KEY));
    setRecents(readSlugList(RECENTS_KEY));
  }, []);

  const toggleFavorite = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    const next = favorites.includes(slug)
      ? favorites.filter((s) => s !== slug)
      : [slug, ...favorites].slice(0, 12);
    setFavorites(next);
    writeSlugList(FAVORITES_KEY, next);
  };

  const pinnedTools = useMemo(
    () =>
      favorites
        .map((s) => TOOLS_BY_SLUG.get(s))
        .filter((t): t is ToolMeta => Boolean(t)),
    [favorites]
  );
  const recentTools = useMemo(
    () =>
      recents
        .filter((s) => !favorites.includes(s))
        .map((s) => TOOLS_BY_SLUG.get(s))
        .filter((t): t is ToolMeta => Boolean(t))
        .slice(0, 6),
    [recents, favorites]
  );

  const q = search.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      ALL_TOOL_ROUTES.filter((t) => {
        const matchesCat = active === "all" || t.category === active;
        if (!matchesCat) return false;
        if (!q) return true;
        return (
          t.name.toLowerCase().includes(q) ||
          t.shortDesc.toLowerCase().includes(q) ||
          t.slug.includes(q)
        );
      }),
    [active, q]
  );

  const visible = q.length > 0 ? filtered.slice(0, 60) : filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;

  const countFor = (catId: "all" | ToolCategory) => CATEGORY_COUNTS[catId] || 0;

  return (
    <section id="tools" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* Pinned Favorites & Recent Tools Personal Bar (stored 100% locally) */}
      {(pinnedTools.length > 0 || recentTools.length > 0) && (
        <div className="mb-8 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
          {pinnedTools.length > 0 && (
            <div>
              <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                Pinned Favorites
              </div>
              <div className="flex flex-wrap gap-2">
                {pinnedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-200/90 bg-amber-50/50 px-3 py-2 text-xs font-semibold text-slate-900 transition hover:border-amber-400 hover:bg-amber-50"
                  >
                    <ToolIcon name={tool.icon} className="h-5 w-5" />
                    {tool.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {recentTools.length > 0 && (
            <div>
              <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                Recently Used
              </div>
              <div className="flex flex-wrap gap-2">
                {recentTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700"
                  >
                    <ToolIcon name={tool.icon} className="h-5 w-5" />
                    {tool.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search + Category Filter Bar */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActive(cat.id);
                setVisibleCount(INITIAL_VISIBLE);
              }}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                active === cat.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-indigo-50/70 hover:text-indigo-700"
              }`}
            >
              {cat.id === "all"
                ? `All Tools (${countFor("all")})`
                : `${cat.label} (${countFor(cat.id)})`}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="tool-filter-search"
            name="toolFilterSearch"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search all ${ALL_TOOL_ROUTES.length} tools...`}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
              aria-label="Clear filter"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-14 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No tools match &ldquo;{search}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActive("all");
            }}
            className="mt-3 rounded-lg bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
          >
            Show all {ALL_TOOL_ROUTES.length} tools
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((tool) => {
              const isPinned = favorites.includes(tool.slug);
              return (
                <SpotlightCard
                  key={tool.slug}
                  className="group relative rounded-3xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/[0.07]"
                >
                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(e, tool.slug)}
                    aria-label={isPinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`}
                    title={isPinned ? "Unpin favorite" : "Pin to favorites"}
                    className={`absolute right-4 top-4 z-10 rounded-full p-1.5 transition ${
                      isPinned
                        ? "bg-amber-50 text-amber-500"
                        : "text-slate-300 opacity-0 group-hover:opacity-100 hover:bg-slate-100 hover:text-amber-500"
                    }`}
                  >
                    <Star
                      className={`h-4 w-4 ${isPinned ? "fill-amber-400" : ""}`}
                    />
                  </button>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="flex h-full flex-col justify-between p-6"
                  >
                    <div>
                      <div className="mb-4 inline-block transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-1">
                        <ToolIcon
                          name={tool.icon}
                          className="h-13 w-13 drop-shadow-md"
                        />
                      </div>
                      <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition">
                        {tool.name}
                      </h2>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {tool.shortDesc}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-end pt-3.5 border-t border-slate-100">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-indigo-600">
                        Open tool
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              );
            })}
          </div>

          {remaining > 0 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + LOAD_STEP)}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-600"
              >
                Load More Tools ({remaining} more)
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50/60 hover:text-indigo-700"
              >
                Show All {filtered.length}
              </button>
            </div>
          )}
          {visibleCount > INITIAL_VISIBLE && remaining === 0 && q.length === 0 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount(INITIAL_VISIBLE)}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Show Fewer Tools
                <ChevronUp className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
