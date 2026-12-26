"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

type BaseMode = "dec" | "bin" | "hex" | "oct" | "text";

export function NumberBaseTool({
  defaultMode = "dec",
}: {
  defaultMode?: BaseMode;
} = {}) {
  const [mode, setMode] = useState<BaseMode>(defaultMode);
  const [input, setInput] = useState(
    defaultMode === "text" ? "Pagyx" : defaultMode === "bin" ? "101010" : defaultMode === "hex" ? "2A" : "42"
  );
  const [copied, setCopied] = useState<string | null>(null);

  let num: number | null = null;
  let textToBin = "";
  let binToText = "";

  if (mode === "text") {
    textToBin = Array.from(input)
      .map((c) => c.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");
  } else {
    const radix = mode === "bin" ? 2 : mode === "hex" ? 16 : mode === "oct" ? 8 : 10;
    const clean = input.trim().replace(/\s+/g, "");
    if (clean) {
      const parsed = parseInt(clean, radix);
      if (!Number.isNaN(parsed) && parsed >= 0) num = parsed;
    }
    if (mode === "bin" && /^[01\s]+$/.test(input.trim())) {
      binToText = input
        .trim()
        .split(/\s+/)
        .map((b) => String.fromCharCode(parseInt(b, 2)))
        .join("");
    }
  }

  const rows =
    mode === "text"
      ? [
          { k: "Binary (8-bit)", v: textToBin || "—" },
          {
            k: "Hexadecimal",
            v:
              Array.from(input)
                .map((c) => c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"))
                .join(" ") || "—",
          },
          {
            k: "ASCII Codes",
            v: Array.from(input).map((c) => c.charCodeAt(0)).join(" ") || "—",
          },
        ]
      : [
          { k: "Decimal (Base 10)", v: num !== null ? num.toString(10) : "—" },
          { k: "Binary (Base 2)", v: num !== null ? num.toString(2) : "—" },
          { k: "Hexadecimal (Base 16)", v: num !== null ? num.toString(16).toUpperCase() : "—" },
          { k: "Octal (Base 8)", v: num !== null ? num.toString(8) : "—" },
          ...(binToText ? [{ k: "Decoded ASCII Text", v: binToText }] : []),
        ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "dec", label: "From Decimal" },
            { id: "bin", label: "From Binary" },
            { id: "hex", label: "From Hex" },
            { id: "oct", label: "From Octal" },
            { id: "text", label: "Text → Binary / Hex" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              mode === m.id
                ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter number or text..."
        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 font-mono text-base font-bold text-slate-900"
      />

      <div className="space-y-3">
        {rows.map((r) => (
          <div
            key={r.k}
            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase text-slate-500">{r.k}</p>
              <code className="block break-all font-mono text-sm font-bold text-slate-950">
                {r.v}
              </code>
            </div>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(r.v);
                setCopied(r.k);
                setTimeout(() => setCopied(null), 1500);
              }}
              className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              {copied === r.k ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied === r.k ? "Copied" : "Copy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
