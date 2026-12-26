"use client";

import { useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import { FileText, Download, Loader2, CheckCircle2, RefreshCw } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBytes,
  formatBytes,
  getPdfJs,
  stripExtension,
} from "@/lib/pdf-utils";

type CompressionPreset = "lossless" | "balanced" | "strong";

export function CompressPdfTool({ targetKb }: { targetKb?: number } = {}) {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [preset, setPreset] = useState<CompressionPreset>(
    targetKb && targetKb <= 500 ? "strong" : "balanced"
  );
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    originalSize: number;
    newSize: number;
    savedPct: number;
  } | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setResult(null);
    const b = new Uint8Array(await f.arrayBuffer());
    setFile(f);
    setBytes(b);
  };

  const handleCompress = async () => {
    if (!bytes || !file) return;
    setBusy(true);
    setError(null);
    setResult(null);
    setProgress("Preparing document...");

    try {
      let outBytes: Uint8Array;

      if (preset === "lossless") {
        setProgress("Optimizing internal PDF object streams...");
        const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
        doc.setTitle("");
        doc.setSubject("");
        doc.setKeywords([]);
        doc.setProducer("Pagyx");
        outBytes = await doc.save({ useObjectStreams: true });
      } else {
        const scale = targetKb
          ? targetKb <= 200
            ? 0.85
            : targetKb <= 500
            ? 1.05
            : 1.3
          : preset === "balanced"
          ? 1.4
          : 1.0;
        const quality = targetKb
          ? targetKb <= 200
            ? 0.42
            : targetKb <= 500
            ? 0.55
            : 0.7
          : preset === "balanced"
          ? 0.72
          : 0.5;
        const pdfjs = await getPdfJs();
        const pdf = await pdfjs.getDocument({ data: bytes.slice() }).promise;
        const outDoc = await PDFDocument.create();

        for (let i = 1; i <= pdf.numPages; i++) {
          setProgress(`Compressing page ${i} of ${pdf.numPages}...`);
          const page = await pdf.getPage(i);
          const origViewport = page.getViewport({ scale: 1 });
          const renderViewport = page.getViewport({ scale });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas context unavailable");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          await page.render({ canvasContext: ctx, viewport: renderViewport, canvas }).promise;
          const jpgDataUrl = canvas.toDataURL("image/jpeg", quality);
          const jpgBytes = await fetch(jpgDataUrl).then((r) => r.arrayBuffer());
          const embedded = await outDoc.embedJpg(jpgBytes);
          const outPage = outDoc.addPage([origViewport.width, origViewport.height]);
          outPage.drawImage(embedded, {
            x: 0,
            y: 0,
            width: origViewport.width,
            height: origViewport.height,
          });
        }
        await pdf.cleanup();
        outBytes = await outDoc.save({ useObjectStreams: true });
      }

      const originalSize = bytes.byteLength;
      const newSize = outBytes.byteLength;
      const savedPct = Math.round(((originalSize - newSize) / originalSize) * 100);

      downloadBytes(outBytes, `${stripExtension(file.name)}-compressed.pdf`);
      setResult({ originalSize, newSize, savedPct });
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Compression failed. Ensure the PDF is not password-protected."
      );
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to compress"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-5 w-5 text-emerald-600 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500">
                  Original size: {formatBytes(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setBytes(null);
                setResult(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {(
              [
                {
                  id: "lossless",
                  title: "Lossless Optimize",
                  desc: "Keeps selectable text & vectors; compresses internal object streams.",
                },
                {
                  id: "balanced",
                  title: "Balanced (Recommended)",
                  desc: "Great clarity at much smaller size—ideal for scans & resumes.",
                },
                {
                  id: "strong",
                  title: "Maximum Shrink",
                  desc: "Smallest possible file size for strict email or portal limits.",
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPreset(opt.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  preset === opt.id
                    ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <p className="text-sm font-semibold text-slate-900">{opt.title}</p>
                <p className="mt-1 text-xs text-slate-500">{opt.desc}</p>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">{progress}</span>
            <button
              type="button"
              onClick={handleCompress}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Compressing..." : "Compress & Download PDF"}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {result && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Compression complete!
          </div>
          <div className="flex items-center gap-4 text-xs sm:text-sm font-medium">
            <span>{formatBytes(result.originalSize)} → {formatBytes(result.newSize)}</span>
            <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">
              {result.savedPct > 0 ? `Saved ${result.savedPct}%` : "Already optimized"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
