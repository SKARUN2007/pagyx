"use client";

import { useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import JSZip from "jszip";
import { FileText, Download, Loader2, CheckCircle2, RefreshCw } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBlob,
  downloadBytes,
  formatBytes,
  parsePageRanges,
  stripExtension,
} from "@/lib/pdf-utils";

export function SplitPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [mode, setMode] = useState<"range" | "all">("range");
  const [rangeInput, setRangeInput] = useState("1");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setDoneMessage(null);
    try {
      const b = new Uint8Array(await f.arrayBuffer());
      const doc = await PDFDocument.load(b, { ignoreEncryption: true });
      const count = doc.getPageCount();
      setFile(f);
      setBytes(b);
      setPageCount(count);
      setRangeInput(count > 1 ? `1-${Math.min(2, count)}` : "1");
    } catch {
      setError("Could not read this PDF. If it is password-protected, unlock it first.");
    }
  };

  const handleSplit = async () => {
    if (!bytes || !file) return;
    setBusy(true);
    setError(null);
    setDoneMessage(null);

    try {
      const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const base = stripExtension(file.name);

      if (mode === "range") {
        const pages = parsePageRanges(rangeInput, pageCount);
        if (pages.length === 0) {
          setError(`Enter valid page numbers between 1 and ${pageCount} (e.g., 1-3, 5).`);
          setBusy(false);
          return;
        }
        const out = await PDFDocument.create();
        const copied = await out.copyPages(
          src,
          pages.map((p) => p - 1)
        );
        copied.forEach((p) => out.addPage(p));
        const outBytes = await out.save();
        downloadBytes(outBytes, `${base}-pages-${rangeInput.replace(/\s+/g, "")}.pdf`);
        setDoneMessage(
          `Extracted ${pages.length} ${pages.length === 1 ? "page" : "pages"} (${formatBytes(
            outBytes.byteLength
          )}).`
        );
      } else {
        const zip = new JSZip();
        for (let i = 0; i < pageCount; i++) {
          const single = await PDFDocument.create();
          const [copied] = await single.copyPages(src, [i]);
          single.addPage(copied);
          const singleBytes = await single.save();
          zip.file(`${base}-page-${String(i + 1).padStart(3, "0")}.pdf`, singleBytes);
        }
        const zipBlob = await zip.generateAsync({ type: "blob" });
        downloadBlob(zipBlob, `${base}-all-${pageCount}-pages.zip`);
        setDoneMessage(`Split into ${pageCount} separate PDFs inside a ZIP archive.`);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to split PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to split"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-5 w-5 text-orange-500 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500">
                  {pageCount} {pageCount === 1 ? "page" : "pages"} · {formatBytes(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setBytes(null);
                setDoneMessage(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setMode("range")}
              className={`rounded-2xl border p-4 text-left transition ${
                mode === "range"
                  ? "border-orange-500 bg-orange-50/60 ring-1 ring-orange-500"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <p className="text-sm font-semibold text-slate-900">
                Extract specific pages
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Download a single PDF containing only the page ranges you pick.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setMode("all")}
              className={`rounded-2xl border p-4 text-left transition ${
                mode === "all"
                  ? "border-orange-500 bg-orange-50/60 ring-1 ring-orange-500"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <p className="text-sm font-semibold text-slate-900">
                Split every page (ZIP)
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Export all {pageCount} pages as individual PDF files in one ZIP.
              </p>
            </button>
          </div>

          {mode === "range" && (
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-800">
                Pages to extract (1–{pageCount})
              </label>
              <input
                type="text"
                value={rangeInput}
                onChange={(e) => setRangeInput(e.target.value)}
                placeholder="e.g. 1-3, 5, 8-10"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
              <p className="text-xs text-slate-500">
                Use commas and hyphens. Example: <code className="rounded bg-slate-100 px-1 py-0.5">1-3, 5</code>
              </p>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSplit}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy
                ? "Splitting..."
                : mode === "range"
                ? "Extract & Download PDF"
                : "Split All & Download ZIP"}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {doneMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          {doneMessage}
        </div>
      )}
    </div>
  );
}
