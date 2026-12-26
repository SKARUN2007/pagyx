"use client";

import { useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  Trash2,
  Download,
  Loader2,
  CheckCircle2,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBytes,
  formatBytes,
  getPdfJs,
  stripExtension,
} from "@/lib/pdf-utils";

interface PageCard {
  uid: string;
  origIndex: number; // 0-based original page index
  dataUrl: string;
}

export function OrganizePdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [originalPages, setOriginalPages] = useState<PageCard[]>([]);
  const [pages, setPages] = useState<PageCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setDoneMessage(null);
    setLoading(true);
    try {
      const b = new Uint8Array(await f.arrayBuffer());
      const pdfjs = await getPdfJs();
      const pdf = await pdfjs.getDocument({ data: b.slice() }).promise;
      const cards: PageCard[] = [];
      const maxPreview = Math.min(pdf.numPages, 48);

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
          cards.push({
            uid: `p-${i}-${Date.now()}`,
            origIndex: i - 1,
            dataUrl: canvas.toDataURL("image/jpeg", 0.75),
          });
        }
      }
      for (let i = maxPreview + 1; i <= pdf.numPages; i++) {
        cards.push({
          uid: `p-${i}-${Date.now()}`,
          origIndex: i - 1,
          dataUrl: "",
        });
      }
      await pdf.cleanup();
      setFile(f);
      setBytes(b);
      setOriginalPages(cards);
      setPages(cards);
    } catch {
      setError("Could not read this PDF. If it is password-protected, unlock it first.");
    } finally {
      setLoading(false);
    }
  };

  const move = (idx: number, delta: number) => {
    const target = idx + delta;
    if (target < 0 || target >= pages.length) return;
    const next = [...pages];
    [next[idx], next[target]] = [next[target], next[idx]];
    setPages(next);
  };

  const duplicate = (idx: number) => {
    const card = pages[idx];
    const copy: PageCard = {
      ...card,
      uid: `dup-${card.origIndex}-${Date.now()}-${Math.random()}`,
    };
    const next = [...pages];
    next.splice(idx + 1, 0, copy);
    setPages(next);
  };

  const remove = (uid: string) => {
    if (pages.length <= 1) {
      setError("A PDF must have at least 1 page.");
      return;
    }
    setError(null);
    setPages((prev) => prev.filter((p) => p.uid !== uid));
  };

  const handleSave = async () => {
    if (!bytes || !file || pages.length === 0) return;
    setBusy(true);
    setError(null);
    setDoneMessage(null);

    try {
      const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const out = await PDFDocument.create();
      const indices = pages.map((p) => p.origIndex);
      const copied = await out.copyPages(src, indices);
      copied.forEach((p) => out.addPage(p));
      const outBytes = await out.save();
      downloadBytes(outBytes, `${stripExtension(file.name)}-organized.pdf`);
      setDoneMessage(
        `Saved reorganized PDF with ${pages.length} ${
          pages.length === 1 ? "page" : "pages"
        } (${formatBytes(outBytes.byteLength)}).`
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to organize PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file && !loading ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to reorder or delete pages"
          onFilesSelected={handleSelect}
        />
      ) : loading ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-500 gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-cyan-600" />
          <p className="text-sm font-medium">Rendering page thumbnails locally...</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="text-sm font-semibold text-slate-800">
              {pages.length} {pages.length === 1 ? "page" : "pages"} kept{" "}
              <span className="text-xs font-normal text-slate-500">
                (originally {originalPages.length})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPages(originalPages);
                  setError(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restore All
              </button>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setBytes(null);
                  setPages([]);
                  setOriginalPages([]);
                  setDoneMessage(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Change file
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[540px] overflow-y-auto p-1">
            {pages.map((p, idx) => (
              <div
                key={p.uid}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-2.5"
              >
                <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-lg bg-white border border-slate-200/80 p-1.5">
                  <span className="absolute left-2 top-2 rounded-md bg-slate-900/85 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    #{idx + 1}
                  </span>
                  {p.dataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.dataUrl}
                      alt={`Page ${p.origIndex + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">
                      Orig p.{p.origIndex + 1}
                    </span>
                  )}
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => move(idx, -1)}
                      disabled={idx === 0}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30"
                      title="Move left"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(idx, 1)}
                      disabled={idx === pages.length - 1}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30"
                      title="Move right"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => duplicate(idx)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-cyan-400 hover:text-cyan-700"
                      title="Duplicate page"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(p.uid)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                      title="Delete page"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Saving..." : "Save Organized PDF"}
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
