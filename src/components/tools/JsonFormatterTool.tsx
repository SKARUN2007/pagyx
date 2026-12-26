"use client";

import { useState } from "react";
import { Copy, Check, CheckCircle2, XCircle, Download } from "lucide-react";
import { downloadBlob } from "@/lib/pdf-utils";

export function JsonFormatterTool() {
  const [input, setInput] = useState('{\n  "app": "Pagyx",\n  "offline": true,\n  "uploads": 0\n}');
  const [error, setError] = useState<string | null>(null);
  const [validMsg, setValidMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const run = (indent: number) => {
    try {
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed, null, indent));
      setError(null);
      setValidMsg(indent === 0 ? "Valid JSON — Minified!" : "Valid JSON — Formatted!");
    } catch (e) {
      setValidMsg(null);
      setError(e instanceof Error ? e.message : "Invalid JSON syntax");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => run(2)}
            className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
          >
            Format (2 spaces)
          </button>
          <button
            type="button"
            onClick={() => run(4)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Format (4 spaces)
          </button>
          <button
            type="button"
            onClick={() => run(0)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Minify
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(input);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={() =>
              downloadBlob(new Blob([input], { type: "application/json" }), "formatted.json")
            }
            className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            .JSON
          </button>
        </div>
      </div>

      <textarea
        rows={13}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setError(null);
          setValidMsg(null);
        }}
        spellCheck={false}
        className="w-full rounded-2xl border border-slate-300 bg-slate-950 p-4 font-mono text-xs sm:text-sm text-emerald-300 focus:outline-none"
      />

      {validMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {validMsg}
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">
          <XCircle className="h-4 w-4 text-rose-600" />
          {error}
        </div>
      )}
    </div>
  );
}
