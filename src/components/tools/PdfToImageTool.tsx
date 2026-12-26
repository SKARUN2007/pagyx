"use client";

import { useState } from "react";
import JSZip from "jszip";
import { FileText, Download, Loader2, CheckCircle2, RefreshCw } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBlob,
  formatBytes,
  getPdfJs,
  stripExtension,
} from "@/lib/pdf-utils";

interface RenderedImage {
  pageNum: number;
  dataUrl: string;
}

export function PdfToImageTool({
  defaultFormat = "jpeg",
}: {
  defaultFormat?: "jpeg" | "png";
} = {}) {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [format, setFormat] = useState<"jpeg" | "png">(defaultFormat);
  const [scale, setScale] = useState<number>(2);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [images, setImages] = useState<RenderedImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setImages([]);
    const b = new Uint8Array(await f.arrayBuffer());
    setFile(f);
    setBytes(b);
  };

  const handleConvert = async () => {
    if (!bytes || !file) return;
    setBusy(true);
    setError(null);
    setImages([]);

    try {
      const pdfjs = await getPdfJs();
      const pdf = await pdfjs.getDocument({ data: bytes.slice() }).promise;
      const rendered: RenderedImage[] = [];
      const mime = format === "jpeg" ? "image/jpeg" : "image/png";

      for (let i = 1; i <= pdf.numPages; i++) {
        setProgress(`Rendering page ${i} of ${pdf.numPages}...`);
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context unavailable");
        if (format === "jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        rendered.push({
          pageNum: i,
          dataUrl: canvas.toDataURL(mime, 0.92),
        });
      }
      await pdf.cleanup();
      setImages(rendered);
    } catch {
      setError("Could not convert this PDF. Ensure it is not password-protected.");
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  const downloadSingle = (img: RenderedImage) => {
    if (!file) return;
    const ext = format === "jpeg" ? "jpg" : "png";
    const a = document.createElement("a");
    a.href = img.dataUrl;
    a.download = `${stripExtension(file.name)}-page-${img.pageNum}.${ext}`;
    a.click();
  };

  const downloadAllZip = async () => {
    if (!file || images.length === 0) return;
    const ext = format === "jpeg" ? "jpg" : "png";
    const base = stripExtension(file.name);
    const zip = new JSZip();
    for (const img of images) {
      const res = await fetch(img.dataUrl);
      const blob = await res.blob();
      zip.file(`${base}-page-${String(img.pageNum).padStart(3, "0")}.${ext}`, blob);
    }
    const zipBlob = await zip.generateAsync({ type: "blob" });
    downloadBlob(zipBlob, `${base}-${ext}-images.zip`);
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to convert to images"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-5 w-5 text-amber-600 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setBytes(null);
                setImages([]);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Output Format
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["jpeg", "png"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`rounded-xl border py-2.5 text-sm font-semibold transition ${
                      format === fmt
                        ? "border-amber-500 bg-amber-50 text-amber-900 ring-1 ring-amber-500"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {fmt === "jpeg" ? "JPG (Smaller)" : "PNG (Crisp)"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Resolution Quality
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { val: 1, label: "1× Fast" },
                  { val: 2, label: "2× HD" },
                  { val: 3, label: "3× Print" },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setScale(opt.val)}
                    className={`rounded-xl border py-2.5 text-xs sm:text-sm font-semibold transition ${
                      scale === opt.val
                        ? "border-amber-500 bg-amber-50 text-amber-900 ring-1 ring-amber-500"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">{progress}</span>
            <button
              type="button"
              onClick={handleConvert}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Converting..." : "Convert Pages to Images"}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {images.length > 0 && (
        <div className="space-y-4 pt-2 border-t border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Converted {images.length} {images.length === 1 ? "page" : "pages"}
            </div>
            <button
              type="button"
              onClick={downloadAllZip}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              Download All as ZIP
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((img) => (
              <div
                key={img.pageNum}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-2.5 space-y-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.dataUrl}
                  alt={`Page ${img.pageNum}`}
                  className="h-36 w-full rounded-lg object-contain bg-white border border-slate-200"
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600">
                    Page {img.pageNum}
                  </span>
                  <button
                    type="button"
                    onClick={() => downloadSingle(img)}
                    className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
                  >
                    Save
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
