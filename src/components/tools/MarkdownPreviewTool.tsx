"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

function mdToHtml(md: string): string {
  const escaped = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/^- (.*)$/gm, "<li>$1</li>")
    .replace(/\n\n+/g, "<br/><br/>");
}

export function MarkdownPreviewTool() {
  const [md, setMd] = useState(
    "# Hello Pagyx\n\nWrite **bold**, *italic*, or `inline code` offline.\n\n- 100% Local\n- Zero Uploads"
  );
  const [copied, setCopied] = useState(false);

  const html = mdToHtml(md);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(html);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied HTML!" : "Copy HTML"}
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <textarea
          rows={12}
          value={md}
          onChange={(e) => setMd(e.target.value)}
          className="w-full rounded-2xl border border-slate-300 bg-white p-4 font-mono text-xs sm:text-sm"
        />
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-2 text-sm text-slate-800 overflow-auto">
          <p className="text-[11px] font-bold uppercase text-slate-400 mb-2">
            Generated HTML Output
          </p>
          <pre className="whitespace-pre-wrap font-mono text-xs text-slate-700">
            {html}
          </pre>
        </div>
      </div>
    </div>
  );
}
