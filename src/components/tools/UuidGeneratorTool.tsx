"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Check, RefreshCw, Download } from "lucide-react";
import { downloadBlob } from "@/lib/pdf-utils";

export function UuidGeneratorTool() {
  const [count, setCount] = useState(10);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [ids, setIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    const list: string[] = [];
    for (let i = 0; i < count; i++) {
      let id: string = crypto.randomUUID();
      if (noHyphens) id = id.replace(/-/g, "");
      if (uppercase) id = id.toUpperCase();
      list.push(id);
    }
    setIds(list);
    setCopied(false);
  }, [count, uppercase, noHyphens]);

  useEffect(() => {
    generate();
  }, [generate]);

  const text = ids.join("\n");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <label className="flex items-center gap-2 font-semibold text-slate-700">
            Quantity:
            <input
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value))))}
              className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm"
            />
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-violet-600" />
            UPPERCASE
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
            <input type="checkbox" checked={noHyphens} onChange={(e) => setNoHyphens(e.target.checked)} className="accent-violet-600" />
            No hyphens
          </label>
        </div>

        <button
          type="button"
          onClick={generate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Regenerate
        </button>
      </div>

      <textarea
        readOnly
        rows={Math.min(12, Math.max(4, count))}
        value={text}
        className="w-full rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs sm:text-sm text-emerald-300"
      />

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied All!" : "Copy All"}
        </button>
        <button
          type="button"
          onClick={() => downloadBlob(new Blob([text], { type: "text/plain" }), `uuids-${count}.txt`)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          <Download className="h-3.5 w-3.5" />
          Download .TXT
        </button>
      </div>
    </div>
  );
}
