"use client";

import { useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  FileText,
  Download,
  Plus,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBytes, formatBytes } from "@/lib/pdf-utils";

interface PdfItem {
  id: string;
  file: File;
  bytes: Uint8Array;
  pageCount: number;
}

export function MergePdfTool() {
  const [items, setItems] = useState<PdfItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const handleAddFiles = async (files: File[]) => {
    setError(null);
    setDoneMessage(null);
    const loaded: PdfItem[] = [];

    for (const file of files) {
      try {
        const buf = await file.arrayBuffer();
        const bytes = new Uint8Array(buf);
        const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
        loaded.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          file,
          bytes,
          pageCount: doc.getPageCount(),
        });
      } catch {
        setError(`Could not read "${file.name}". Make sure it is a valid, unencrypted PDF.`);
      }
    }

    if (loaded.length > 0) {
      setItems((prev) => [...prev, ...loaded]);
    }
  };

  const move = (index: number, delta: number) => {
    const next = [...items];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setDoneMessage(null);
  };

  const handleMerge = async () => {
    if (items.length < 2) {
      setError("Please add at least 2 PDF files to merge.");
      return;
    }
    setBusy(true);
    setError(null);
    setDoneMessage(null);
    try {
      const merged = await PDFDocument.create();
      for (const item of items) {
        const src = await PDFDocument.load(item.bytes, { ignoreEncryption: true });
        const copied = await merged.copyPages(src, src.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const outBytes = await merged.save();
      downloadBytes(outBytes, `merged-${items.length}-files.pdf`);
      setDoneMessage(
        `Merged ${items.length} PDFs (${merged.getPageCount()} pages, ${formatBytes(
          outBytes.byteLength
        )}).`
      );
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Failed to merge PDFs. One of the files may be password-protected."
      );
    } finally {
      setBusy(false);
    }
  };

  const totalPages = items.reduce((acc, i) => acc + i.pageCount, 0);

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="application/pdf,.pdf"
        multiple
        label={
          items.length === 0
            ? "Select PDF files to merge"
            : "Add more PDF files"
        }
        onFilesSelected={handleAddFiles}
      />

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

      {items.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              {items.length} {items.length === 1 ? "file" : "files"} · {totalPages} total pages
            </p>
            <button
              type="button"
              onClick={() => {
                setItems([]);
                setDoneMessage(null);
              }}
              className="text-xs font-medium text-slate-500 hover:text-rose-600"
            >
              Clear all
            </button>
          </div>

          <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50/50">
            {items.map((item, idx) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-slate-600 ring-1 ring-slate-200">
                    {idx + 1}
                  </span>
                  <FileText className="h-5 w-5 shrink-0 text-rose-500" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {item.file.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.pageCount} {item.pageCount === 1 ? "page" : "pages"} ·{" "}
                      {formatBytes(item.file.size)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => move(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-slate-900 disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(idx, 1)}
                    disabled={idx === items.length - 1}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-slate-900 disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    title="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              <Plus className="h-4 w-4" />
              Add more
              <input
                type="file"
                accept="application/pdf,.pdf"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files) handleAddFiles(Array.from(e.target.files));
                  e.target.value = "";
                }}
              />
            </label>
            <button
              type="button"
              onClick={handleMerge}
              disabled={busy || items.length < 2}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Merging..." : "Merge & Download PDF"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
