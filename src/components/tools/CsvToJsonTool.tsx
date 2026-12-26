"use client";

import { useState } from "react";
import { ArrowLeftRight, Copy, Check, Download } from "lucide-react";
import { downloadBlob } from "@/lib/pdf-utils";

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  result.push(cur);
  return result;
}

export function CsvToJsonTool() {
  const [mode, setMode] = useState<"csv2json" | "json2csv">("csv2json");
  const [input, setInput] = useState("name,role,city\nAarav,Founder,Bengaluru\nMaya,Designer,London");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const convert = () => {
    setError(null);
    try {
      if (mode === "csv2json") {
        const lines = input.trim().split(/\r?\n/).filter(Boolean);
        if (lines.length < 2) throw new Error("Need at least a header row and 1 data row.");
        const headers = parseCsvLine(lines[0]).map((h) => h.trim());
        const rows = lines.slice(1).map((line) => {
          const vals = parseCsvLine(line);
          const obj: Record<string, string> = {};
          headers.forEach((h, i) => {
            obj[h] = (vals[i] ?? "").trim();
          });
          return obj;
        });
        setOutput(JSON.stringify(rows, null, 2));
      } else {
        const arr = JSON.parse(input);
        if (!Array.isArray(arr) || arr.length === 0) {
          throw new Error("Input must be a non-empty JSON array of objects.");
        }
        const headers = Array.from(
          new Set(arr.flatMap((row) => Object.keys(row as Record<string, unknown>)))
        );
        const escapeCell = (v: unknown) => {
          const s = v === null || v === undefined ? "" : String(v);
          return s.includes(",") || s.includes('"') || s.includes("\n")
            ? `"${s.replace(/"/g, '""')}"`
            : s;
        };
        const csvLines = [
          headers.map(escapeCell).join(","),
          ...arr.map((row) =>
            headers.map((h) => escapeCell((row as Record<string, unknown>)[h])).join(",")
          ),
        ];
        setOutput(csvLines.join("\n"));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => setMode("csv2json")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
              mode === "csv2json" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
            }`}
          >
            CSV → JSON
          </button>
          <button
            type="button"
            onClick={() => setMode("json2csv")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
              mode === "json2csv" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
            }`}
          >
            JSON → CSV
          </button>
        </div>

        <button
          type="button"
          onClick={convert}
          className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-5 py-2 text-xs font-semibold text-white hover:bg-cyan-700"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          Convert
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            {mode === "csv2json" ? "Input CSV" : "Input JSON Array"}
          </label>
          <textarea
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-white p-3.5 font-mono text-xs"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold uppercase text-slate-500">
              {mode === "csv2json" ? "Output JSON" : "Output CSV"}
            </label>
            {output && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(output);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      new Blob([output], { type: "text/plain" }),
                      mode === "csv2json" ? "converted.json" : "converted.csv"
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700"
                >
                  <Download className="h-3 w-3" />
                  Save
                </button>
              </div>
            )}
          </div>
          <textarea
            readOnly
            rows={10}
            value={output}
            placeholder="Click Convert to see result..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs text-emerald-300"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">
          {error}
        </div>
      )}
    </div>
  );
}
