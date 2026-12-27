"use client";

import { useState, useEffect, useRef } from "react";
import { PDFDocument, StandardFonts, rgb } from "@cantoo/pdf-lib";
import {
  Type,
  Check,
  Highlighter,
  Eraser,
  Undo2,
  Trash2,
  Download,
  Loader2,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBytes,
  formatBytes,
  renderPdfPageToDataUrl,
  stripExtension,
} from "@/lib/pdf-utils";

type AnnotMode = "text" | "check" | "highlight" | "whiteout";

interface PdfAnnotation {
  id: string;
  page: number; // 1-based
  mode: AnnotMode;
  xRatio: number; // 0..1 from left
  yRatio: number; // 0..1 from top
  text?: string;
  fontSize?: number;
  colorHex: string;
  widthRatio?: number;
  heightRatio?: number;
}

function hexToRgbNorm(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function sanitizeWinAnsi(str: string): string {
  return str.replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

export function EditPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [pageNum, setPageNum] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [previewUrl, setPreviewUrl] = useState("");
  const [rendering, setRendering] = useState(false);

  const [mode, setMode] = useState<AnnotMode>("text");
  const [textInput, setTextInput] = useState("Approved");
  const [fontSize, setFontSize] = useState(14);
  const [colorHex, setColorHex] = useState("#0f172a");
  const [annotations, setAnnotations] = useState<PdfAnnotation[]>([]);
  const [busy, setBusy] = useState(false);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!bytes) return;
    let cancelled = false;
    setRendering(true);
    renderPdfPageToDataUrl(bytes, pageNum, 1.35)
      .then((res) => {
        if (!cancelled) {
          setPreviewUrl(res.dataUrl);
          setTotalPages(res.totalPages);
        }
      })
      .catch(() => {
        if (!cancelled) setError("Could not render this PDF page.");
      })
      .finally(() => {
        if (!cancelled) setRendering(false);
      });
    return () => {
      cancelled = true;
    };
  }, [bytes, pageNum]);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setDoneMsg(null);
    setAnnotations([]);
    setPageNum(1);
    setFile(f);
    setBytes(new Uint8Array(await f.arrayBuffer()));
  };

  const handlePageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const img = imgRef.current;
    if (!img) return;
    const rect = img.getBoundingClientRect();
    const xRatio = Math.max(0.01, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    const yRatio = Math.max(0.01, Math.min(0.96, (e.clientY - rect.top) / rect.height));

    const next: PdfAnnotation = {
      id: `${Date.now()}-${Math.random()}`,
      page: pageNum,
      mode,
      xRatio,
      yRatio,
      text: mode === "text" ? textInput.trim() || "Text" : mode === "check" ? "X" : undefined,
      fontSize,
      colorHex:
        mode === "highlight"
          ? "#fde047"
          : mode === "whiteout"
          ? "#ffffff"
          : colorHex,
      widthRatio: mode === "highlight" ? 0.24 : mode === "whiteout" ? 0.2 : undefined,
      heightRatio: mode === "highlight" ? 0.028 : mode === "whiteout" ? 0.032 : undefined,
    };
    setAnnotations((prev) => [...prev, next]);
    setDoneMsg(null);
  };

  const pageAnnotations = annotations.filter((a) => a.page === pageNum);

  const handleUndo = () => {
    setAnnotations((prev) => {
      const idx = [...prev].reverse().findIndex((a) => a.page === pageNum);
      if (idx === -1) return prev;
      const realIdx = prev.length - 1 - idx;
      return prev.filter((_, i) => i !== realIdx);
    });
  };

  const handleClearPage = () => {
    setAnnotations((prev) => prev.filter((a) => a.page !== pageNum));
  };

  const handleSave = async () => {
    if (!bytes || !file) return;
    setBusy(true);
    setError(null);
    setDoneMsg(null);

    try {
      const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const pdfPages = pdfDoc.getPages();

      for (const a of annotations) {
        const p = pdfPages[a.page - 1];
        if (!p) continue;
        const { width, height } = p.getSize();
        const x = a.xRatio * width;
        const yFromTop = a.yRatio * height;
        const [r, g, b] = hexToRgbNorm(a.colorHex);

        if (a.mode === "whiteout") {
          const w = (a.widthRatio || 0.2) * width;
          const h = (a.heightRatio || 0.032) * height;
          p.drawRectangle({
            x,
            y: height - yFromTop - h / 2,
            width: w,
            height: h,
            color: rgb(1, 1, 1),
          });
        } else if (a.mode === "highlight") {
          const w = (a.widthRatio || 0.24) * width;
          const h = (a.heightRatio || 0.028) * height;
          p.drawRectangle({
            x,
            y: height - yFromTop - h / 2,
            width: w,
            height: h,
            color: rgb(0.99, 0.88, 0.28),
            opacity: 0.42,
          });
        } else if (a.mode === "check") {
          const sz = a.fontSize || 16;
          p.drawLine({
            start: { x, y: height - yFromTop },
            end: { x: x + sz * 0.35, y: height - yFromTop - sz * 0.35 },
            thickness: 2.2,
            color: rgb(r, g, b),
          });
          p.drawLine({
            start: { x: x + sz * 0.35, y: height - yFromTop - sz * 0.35 },
            end: { x: x + sz * 0.95, y: height - yFromTop + sz * 0.45 },
            thickness: 2.2,
            color: rgb(r, g, b),
          });
        } else if (a.mode === "text" && a.text) {
          const safe = sanitizeWinAnsi(a.text);
          if (safe) {
            const sz = a.fontSize || 14;
            p.drawText(safe, {
              x,
              y: height - yFromTop - sz * 0.35,
              size: sz,
              font,
              color: rgb(r, g, b),
            });
          }
        }
      }

      const out = await pdfDoc.save();
      downloadBytes(out, `${stripExtension(file.name)}-edited.pdf`);
      setDoneMsg(
        `Saved edited PDF with ${annotations.length} ${
          annotations.length === 1 ? "annotation" : "annotations"
        }!`
      );
    } catch {
      setError("Could not save edited PDF. Ensure the PDF is not locked.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to edit, annotate, or fill forms locally"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="space-y-5">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "text", label: "Add Text", icon: Type },
                  { id: "check", label: "Checkmark ✓", icon: Check },
                  { id: "highlight", label: "Highlight", icon: Highlighter },
                  { id: "whiteout", label: "White-Out", icon: Eraser },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      mode === item.id
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-indigo-50"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={pageAnnotations.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              >
                <Undo2 className="h-3.5 w-3.5" />
                Undo
              </button>
              <button
                type="button"
                onClick={handleClearPage}
                disabled={pageAnnotations.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-rose-600 disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setBytes(null);
                  setAnnotations([]);
                  setPreviewUrl("");
                  setDoneMsg(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-white hover:text-slate-900"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Change PDF
              </button>
            </div>
          </div>

          {/* Tool Options */}
          {(mode === "text" || mode === "check") && (
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3">
              {mode === "text" && (
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
                    Text to place (click anywhere on PDF below)
                  </label>
                  <input
                    type="text"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Type text to stamp on PDF..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
                  Size ({fontSize}pt)
                </label>
                <input
                  type="range"
                  min={9}
                  max={32}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-28 accent-indigo-600"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
                  Color
                </label>
                <div className="flex items-center gap-1.5">
                  {["#0f172a", "#1d4ed8", "#dc2626", "#059669"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColorHex(c)}
                      style={{ backgroundColor: c }}
                      className={`h-6 w-6 rounded-full ring-offset-2 ${
                        colorHex === c ? "ring-2 ring-indigo-600" : ""
                      }`}
                      aria-label={`Color ${c}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Page Navigation */}
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>
              <strong>{file.name}</strong> ({formatBytes(file.size)}) · Click anywhere on the page to place{" "}
              <strong className="text-indigo-700 capitalize">{mode}</strong>
            </span>
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pageNum <= 1}
                  onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 bg-white p-1.5 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-semibold">
                  Page {pageNum} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={pageNum >= totalPages}
                  onClick={() => setPageNum((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 bg-white p-1.5 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Interactive PDF Canvas */}
          <div className="flex justify-center rounded-2xl border border-slate-200 bg-slate-100 p-4 overflow-auto">
            {rendering || !previewUrl ? (
              <div className="flex items-center gap-2 py-20 text-sm text-slate-500">
                <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
                Rendering page...
              </div>
            ) : (
              <div
                onClick={handlePageClick}
                className="relative inline-block cursor-crosshair select-none shadow-lg"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={imgRef}
                  src={previewUrl}
                  alt={`PDF Page ${pageNum}`}
                  className="block max-h-[680px] w-auto rounded-lg bg-white"
                  draggable={false}
                />
                {pageAnnotations.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      left: `${a.xRatio * 100}%`,
                      top: `${a.yRatio * 100}%`,
                      width: a.widthRatio ? `${a.widthRatio * 100}%` : undefined,
                      height: a.heightRatio ? `${a.heightRatio * 100}%` : undefined,
                      transform: "translate(0, -50%)",
                    }}
                    className="pointer-events-none absolute"
                  >
                    {a.mode === "whiteout" && (
                      <div className="h-full w-full rounded-xs bg-white ring-1 ring-slate-300/80" />
                    )}
                    {a.mode === "highlight" && (
                      <div className="h-full w-full rounded-xs bg-yellow-300/45" />
                    )}
                    {a.mode === "check" && (
                      <span
                        style={{ color: a.colorHex, fontSize: `${a.fontSize || 16}px` }}
                        className="font-extrabold leading-none"
                      >
                        ✓
                      </span>
                    )}
                    {a.mode === "text" && (
                      <span
                        style={{ color: a.colorHex, fontSize: `${a.fontSize || 14}px` }}
                        className="whitespace-nowrap font-bold leading-none"
                      >
                        {a.text}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-500">
              {annotations.length} total {annotations.length === 1 ? "edit" : "edits"} placed across document
            </span>
            <button
              type="button"
              disabled={busy || annotations.length === 0}
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              {busy ? "Saving PDF..." : "Save & Download Edited PDF"}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}
      {doneMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {doneMsg}
        </div>
      )}
    </div>
  );
}
