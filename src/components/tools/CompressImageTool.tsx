"use client";

import { useState } from "react";
import JSZip from "jszip";
import { Download, Loader2, CheckCircle2, Trash2 } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/pdf-utils";

interface CompressedItem {
  id: string;
  name: string;
  origSize: number;
  newSize: number;
  blob: Blob;
  previewUrl: string;
}

export function CompressImageTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [quality, setQuality] = useState(75);
  const [format, setFormat] = useState<"jpeg" | "webp">("jpeg");
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<CompressedItem[]>([]);

  const handleSelect = (incoming: File[]) => {
    setFiles((prev) => [...prev, ...incoming]);
    setResults([]);
  };

  const handleCompress = async () => {
    if (files.length === 0) return;
    setBusy(true);
    const out: CompressedItem[] = [];
    const mime = format === "jpeg" ? "image/jpeg" : "image/webp";

    try {
      for (const file of files) {
        const bitmap = await createImageBitmap(file);
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const ctx = canvas.getContext("2d")!;
        if (format === "jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(bitmap, 0, 0);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, mime, quality / 100)
        );
        if (blob) {
          out.push({
            id: `${file.name}-${Math.random()}`,
            name: `${stripExtension(file.name)}-compressed.${format === "jpeg" ? "jpg" : "webp"}`,
            origSize: file.size,
            newSize: blob.size,
            blob,
            previewUrl: URL.createObjectURL(blob),
          });
        }
      }
      setResults(out);
    } finally {
      setBusy(false);
    }
  };

  const downloadAll = async () => {
    if (results.length === 1) {
      downloadBlob(results[0].blob, results[0].name);
      return;
    }
    const zip = new JSZip();
    results.forEach((r) => zip.file(r.name, r.blob));
    const zipBlob = await zip.generateAsync({ type: "blob" });
    downloadBlob(zipBlob, `compressed-${results.length}-images.zip`);
  };

  const totalOrig = results.reduce((a, r) => a + r.origSize, 0);
  const totalNew = results.reduce((a, r) => a + r.newSize, 0);
  const savedPct = totalOrig > 0 ? Math.round(((totalOrig - totalNew) / totalOrig) * 100) : 0;

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        multiple
        label="Select JPG, PNG, or WebP images to compress"
        onFilesSelected={handleSelect}
      />

      {files.length > 0 && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Compression Quality: {quality}%
              </label>
              <input
                type="range"
                min={20}
                max={95}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Output Format
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["jpeg", "webp"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`rounded-lg border py-2 text-xs font-semibold uppercase ${
                      format === fmt
                        ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {fmt === "jpeg" ? "JPG" : "WebP (Smallest)"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">
              {files.length} {files.length === 1 ? "image" : "images"} queued
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFiles([]);
                  setResults([]);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
              <button
                type="button"
                onClick={handleCompress}
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                {busy ? "Compressing..." : "Compress Images"}
              </button>
            </div>
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-4 border-t border-slate-200 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              {formatBytes(totalOrig)} → {formatBytes(totalNew)} ({savedPct > 0 ? `Saved ${savedPct}%` : "Optimized"})
            </div>
            <button
              type="button"
              onClick={downloadAll}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              {results.length === 1 ? "Download Image" : "Download All (ZIP)"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
