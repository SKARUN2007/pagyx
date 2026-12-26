"use client";

import { useState } from "react";
import { Copy, Check, Trash2 } from "lucide-react";

export function CaseConverterTool() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const transform = (fn: (s: string) => string) => {
    setText((prev) => fn(prev));
  };

  const toTitle = (s: string) =>
    s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

  const toCamel = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr: string) => chr.toUpperCase());

  const toSnake = (s: string) =>
    s
      .trim()
      .replace(/([a-z])([A-Z])/g, "$1_$2")
      .replace(/[\s-]+/g, "_")
      .toLowerCase();

  const dedupeLines = (s: string) =>
    Array.from(new Set(s.split(/\r?\n/))).join("\n");

  const cleanSpaces = (s: string) =>
    s
      .split(/\r?\n/)
      .map((l) => l.trim().replace(/\s+/g, " "))
      .filter(Boolean)
      .join("\n");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { label: "UPPERCASE", fn: (s: string) => s.toUpperCase() },
          { label: "lowercase", fn: (s: string) => s.toLowerCase() },
          { label: "Title Case", fn: toTitle },
          { label: "camelCase", fn: toCamel },
          { label: "snake_case", fn: toSnake },
          { label: "Clean Spaces", fn: cleanSpaces },
          { label: "Remove Duplicate Lines", fn: dedupeLines },
        ].map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() => transform(btn.fn)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-amber-400 hover:bg-amber-50 transition"
          >
            {btn.label}
          </button>
        ))}
      </div>

      <textarea
        rows={10}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text here and click any transformation button above..."
        className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm text-slate-900"
      />

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setText("")}
          className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-slate-500 hover:text-rose-600"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear
        </button>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
          disabled={!text}
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-5 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-40"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied!" : "Copy Result"}
        </button>
      </div>
    </div>
  );
}
