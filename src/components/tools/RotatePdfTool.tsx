"use client";

import { useState } from "react";
import { PDFDocument, degrees } from "@cantoo/pdf-lib";
import {
  RotateCw,
  RotateCcw,
  Download,
  Loader2,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBytes,
  getPdfJs,
  stripExtension,
} from "@/lib/pdf-utils";

interface PageThumb {
  pageNum: number;
  dataUrl: string;
  rotationDelta: number;
}

export function RotatePdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [thumbs, setThumbs] = useState<PageThumb[]>([]);
  const [loadingThumbs, setLoadingThumbs] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setDoneMessage(null);
    setLoadingThumbs(true);
    try {
      const b = new Uint8Array(await f.arrayBuffer());
      const pdfjs = await getPdfJs();
      const pdf = await pdfjs.getDocument({ data: b.slice() }).promise;
      const list: PageThumb[] = [];
      const maxPreview = Math.min(pdf.numPages, 40);

      for (let i = 1; i <= maxPreview; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 0.35 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          list.push({
            pageNum: i,
            dataUrl: canvas.toDataURL("image/jpeg", 0.75),
            rotationDelta: 0,
          });
        }
      }
      // If more than 40 pages, keep track of remaining pages without thumbnails
      for (let i = maxPreview + 1; i <= pdf.numPages; i++) {
        list.push({ pageNum: i, dataUrl: "", rotationDelta: 0 });
      }
      await pdf.cleanup();
      setFile(f);
      setBytes(b);
      setThumbs(list);
    } catch {
      setError("Could not load this PDF. Make sure it is unencrypted.");
    } finally {
      setLoadingThumbs(false);
    }
  };

  const rotatePage = (pageNum: number, delta: number) => {
    setThumbs((prev) =>
      prev.map((t) =>
        t.pageNum === pageNum
          ? { ...t, rotationDelta: (t.rotationDelta + delta + 360) % 360 }
          : t
      )
    );
  };

  const rotateAll = (delta: number) => {
    setThumbs((prev) =>
      prev.map((t) => ({
        ...t,
        rotationDelta: (t.rotationDelta + delta + 360) % 360,
      }))
    );
  };

  const handleSave = async () => {
    if (!bytes || !file) return;
    setBusy(true);
    setError(null);
    setDoneMessage(null);
    try {
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const pages = doc.getPages();
      thumbs.forEach((t, idx) => {
        if (t.rotationDelta !== 0 && pages[idx]) {
          const current = pages[idx].getRotation().angle;
          pages[idx].setRotation(degrees((current + t.rotationDelta) % 360));
        }
      });
      const outBytes = await doc.save();
      downloadBytes(outBytes, `${stripExtension(file.name)}-rotated.pdf`);
      setDoneMessage("Saved rotated PDF!");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save rotated PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file && !loadingThumbs ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to rotate"
          onFilesSelected={handleSelect}
        />
      ) : loadingThumbs ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-500 gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
          <p className="text-sm font-medium">Rendering page previews locally...</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => rotateAll(-90)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Rotate All Left
              </button>
              <button
                type="button"
                onClick={() => rotateAll(90)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCw className="h-3.5 w-3.5" />
                Rotate All Right
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setBytes(null);
                setThumbs([]);
                setDoneMessage(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[520px] overflow-y-auto p-1">
            {thumbs.map((t) => (
              <div
                key={t.pageNum}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50/70 p-3"
              >
                <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-lg bg-white border border-slate-200/80 p-2">
                  {t.dataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={t.dataUrl}
                      alt={`Page ${t.pageNum}`}
                      style={{ transform: `rotate(${t.rotationDelta}deg)` }}
                      className="max-h-full max-w-full object-contain transition-transform duration-200"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">Page {t.pageNum}</span>
                  )}
                </div>
                <div className="mt-2.5 flex w-full items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">
                    Page {t.pageNum}
                    {t.rotationDelta > 0 && (
                      <span className="ml-1 text-sky-600">({t.rotationDelta}°)</span>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => rotatePage(t.pageNum, 90)}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:border-sky-400 hover:text-sky-600"
                    title="Rotate 90° clockwise"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Saving..." : "Save Rotated PDF"}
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
