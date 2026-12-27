"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, X, ShieldCheck } from "lucide-react";
import { ALL_TOOL_ROUTES } from "@/lib/presets";
import { ToolIcon } from "@/components/ToolLayout";

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? ALL_TOOL_ROUTES.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortDesc.toLowerCase().includes(q) ||
          t.slug.includes(q) ||
          t.category.includes(q)
      ).slice(0, 40)
    : ALL_TOOL_ROUTES.slice(0, 50);

  const navigate = (slug: string) => {
    onClose();
    setQuery("");
    router.push(`/tools/${slug}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 sm:pt-24 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
          <Search className="h-5 w-5 text-slate-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches[0]) {
                navigate(matches[0].slug);
              }
            }}
            placeholder={`Search all ${ALL_TOOL_ROUTES.length.toLocaleString()}+ offline tools (e.g. sip, 200kb, binary, utc to ist)...`}
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {matches.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No PDF tool found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {matches.map((tool) => (
                <li key={tool.slug}>
                  <button
                    type="button"
                    onClick={() => navigate(tool.slug)}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-indigo-50/80"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ToolIcon name={tool.icon} className="h-9 w-9 shrink-0 drop-shadow-2xs" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-700">
                            {tool.name}
                          </p>
                          {tool.badge && (
                            <span className="rounded-full bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                              {tool.badge}
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-slate-500">
                          {tool.shortDesc}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-indigo-600 transition" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            All tools run 100% offline in your browser
          </span>
          <span>Press Enter to open · Esc to close</span>
        </div>
      </div>
    </div>
  );
}
