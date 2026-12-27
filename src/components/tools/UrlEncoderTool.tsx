"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function UrlEncoderTool({
  defaultMode = "encode",
}: {
  defaultMode?: "encode" | "decode";
} = {}) {
  const [mode, setMode] = useState<"encode" | "decode">(defaultMode);
  const [input, setInput] = useState("https://pagyx.site/?q=hello world&safe=100%");
  const [copied, setCopied] = useState(false);

  let output = "";
  let error: string | null = null;
  try {
    output =
      mode === "encode" ? encodeURIComponent(input) : decodeURIComponent(input);
  } catch {
    error = "Invalid URL-encoded string.";
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2 max-w-sm">
        {(["encode", "decode"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-xl border py-2 text-xs font-semibold capitalize ${
              mode === m
                ? "border-sky-600 bg-sky-50 text-sky-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            URL {m}
          </button>
        ))}
      </div>

      <textarea
        rows={4}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste URL or query string..."
        className="w-full rounded-2xl border border-slate-300 bg-white p-4 font-mono text-xs sm:text-sm"
      />

      {error ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">
          {error}
        </p>
      ) : (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold uppercase text-slate-500">Result</span>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(output);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <textarea
            readOnly
            rows={4}
            value={output}
            className="w-full rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs sm:text-sm text-emerald-300"
          />
        </div>
      )}
    </div>
  );
}
