"use client";

import { useState } from "react";
import {
  FileDiff,
  Download,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob } from "@/lib/pdf-utils";
import { extractStructuredPagesFromPdf } from "@/lib/pdf-to-docx";

interface DiffEntry {
  type: "same" | "added" | "removed";
  text: string;
}

function computeLineDiff(aLines: string[], bLines: string[]): DiffEntry[] {
  // Fast LCS diff capped gracefully for very large documents
  const maxLen = 400;
  const a = aLines.slice(0, maxLen);
  const b = bLines.slice(0, maxLen);
  const m = a.length;
  const n = b.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const out: DiffEntry[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      out.push({ type: "same", text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: "removed", text: a[i] });
      i++;
    } else {
      out.push({ type: "added", text: b[j] });
      j++;
    }
  }
  while (i < m) out.push({ type: "removed", text: a[i++] });
  while (j < n) out.push({ type: "added", text: b[j++] });
  return out;
}

export function ComparePdfTool() {
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);
  const [diff, setDiff] = useState<DiffEntry[]>([]);
  const [onlyChanges, setOnlyChanges] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompare = async () => {
    if (!fileA || !fileB) return;
    setBusy(true);
    setError(null);
    setDiff([]);

    try {
      const [bytesA, bytesB] = await Promise.all([
        fileA.arrayBuffer().then((b) => new Uint8Array(b)),
        fileB.arrayBuffer().then((b) => new Uint8Array(b)),
      ]);
      const [resA, resB] = await Promise.all([
        extractStructuredPagesFromPdf(bytesA),
        extractStructuredPagesFromPdf(bytesB),
      ]);

      const linesA = resA.pages
        .flatMap((p) => p.plainText.split(/\r?\n/))
        .map((l) => l.trim())
        .filter(Boolean);
      const linesB = resB.pages
        .flatMap((p) => p.plainText.split(/\r?\n/))
        .map((l) => l.trim())
        .filter(Boolean);

      if (linesA.length === 0 && linesB.length === 0) {
        setError(
          "Neither PDF contains selectable text (they may be scanned images)."
        );
        return;
      }

      setDiff(computeLineDiff(linesA, linesB));
    } catch {
      setError("Could not compare these PDFs. Ensure neither file is password-protected.");
    } finally {
      setBusy(false);
    }
  };

  const addedCount = diff.filter((d) => d.type === "added").length;
  const removedCount = diff.filter((d) => d.type === "removed").length;
  const sameCount = diff.filter((d) => d.type === "same").length;
  const visible = onlyChanges ? diff.filter((d) => d.type !== "same") : diff;

  const handleExportReport = () => {
    const report = [
      `Pagyx PDF Comparison Report`,
      `Original (v1): ${fileA?.name}`,
      `Updated (v2): ${fileB?.name}`,
      `Summary: +${addedCount} added, -${removedCount} removed, ${sameCount} unchanged`,
      `--------------------------------------------------`,
      ...diff.map((d) =>
        d.type === "added"
          ? `+ ${d.text}`
          : d.type === "removed"
          ? `- ${d.text}`
          : `  ${d.text}`
      ),
    ].join("\n");
    downloadBlob(
      new Blob([report], { type: "text/plain;charset=utf-8" }),
      "pdf-comparison-report.txt"
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            1. Original PDF (v1)
          </p>
          {fileA ? (
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <span className="truncate text-sm font-semibold text-slate-900">
                {fileA.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setFileA(null);
                  setDiff([]);
                }}
                className="text-xs font-medium text-slate-500 hover:text-rose-600"
              >
                Change
              </button>
            </div>
          ) : (
            <FileDropzone
              accept="application/pdf,.pdf"
              label="Select Original PDF (v1)"
              onFilesSelected={(f) => {
                setFileA(f[0] || null);
                setDiff([]);
              }}
            />
          )}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            2. Updated PDF (v2)
          </p>
          {fileB ? (
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <span className="truncate text-sm font-semibold text-slate-900">
                {fileB.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setFileB(null);
                  setDiff([]);
                }}
                className="text-xs font-medium text-slate-500 hover:text-rose-600"
              >
                Change
              </button>
            </div>
          ) : (
            <FileDropzone
              accept="application/pdf,.pdf"
              label="Select Updated PDF (v2)"
              onFilesSelected={(f) => {
                setFileB(f[0] || null);
                setDiff([]);
              }}
            />
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {(fileA || fileB) && (
          <button
            type="button"
            onClick={() => {
              setFileA(null);
              setFileB(null);
              setDiff([]);
              setError(null);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset both
          </button>
        )}
        <button
          type="button"
          disabled={!fileA || !fileB || busy}
          onClick={handleCompare}
          className="ml-auto inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDiff className="h-4 w-4" />}
          {busy ? "Comparing locally..." : "Compare PDFs"}
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {diff.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">
                +{addedCount} added
              </span>
              <span className="rounded-full bg-rose-100 px-3 py-1 text-rose-800">
                -{removedCount} removed
              </span>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-slate-700">
                {sameCount} unchanged
              </span>
            </div>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyChanges}
                  onChange={(e) => setOnlyChanges(e.target.checked)}
                  className="h-3.5 w-3.5 accent-indigo-600"
                />
                Changes only
              </label>
              <button
                type="button"
                onClick={handleExportReport}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                Export Report
              </button>
            </div>
          </div>

          <div className="max-h-[480px] overflow-auto rounded-2xl border border-slate-200 bg-white font-mono text-xs divide-y divide-slate-100">
            {visible.length === 0 ? (
              <div className="p-8 text-center text-sm font-sans text-emerald-700 font-semibold">
                Both PDFs have identical text content!
              </div>
            ) : (
              visible.map((entry, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-2 ${
                    entry.type === "added"
                      ? "bg-emerald-50 text-emerald-950"
                      : entry.type === "removed"
                      ? "bg-rose-50 text-rose-950 line-through"
                      : "text-slate-600"
                  }`}
                >
                  <span className="inline-block w-5 font-bold select-none">
                    {entry.type === "added" ? "+" : entry.type === "removed" ? "-" : " "}
                  </span>
                  {entry.text}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
