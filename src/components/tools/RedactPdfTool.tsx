"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import {
  EyeOff,
  Download,
  Loader2,
  CheckCircle2,
  RefreshCw,
  Undo2,
  Trash2,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBytes,
  getPdfJs,
  renderPdfPageToDataUrl,
  stripExtension,
} from "@/lib/pdf-utils";

interface RedactBox {
  id: string;
  pageNum: number;
  xPct: number; // 0..100
  yPct: number; // 0..100
  wPct: number;
  hPct: number;
}

export function RedactPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const [previewUrl, setPreviewUrl] = useState("");
  const [boxes, setBoxes] = useState<RedactBox[]>([]);
  const [draftBox, setDraftBox] = useState<RedactBox | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const startPtRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!bytes) return;
    let cancelled = false;
    renderPdfPageToDataUrl(bytes, pageNum, 1.15, "image/jpeg", 0.88)
      .then((res) => {
        if (!cancelled) {
          setPreviewUrl(res.dataUrl);
          setTotalPages(res.totalPages);
        }
      })
      .catch(() => {
        if (!cancelled) setError("Could not preview PDF page.");
      });
    return () => {
      cancelled = true;
    };
  }, [bytes, pageNum]);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setDoneMessage(null);
    setBoxes([]);
    setPageNum(1);
    setFile(f);
    setBytes(new Uint8Array(await f.arrayBuffer()));
  };

  const getRelPct = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current!.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getRelPct(e);
    startPtRef.current = pt;
    setDraftBox({
      id: "draft",
      pageNum,
      xPct: pt.x,
      yPct: pt.y,
      wPct: 0,
      hPct: 0,
    });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!startPtRef.current || !containerRef.current) return;
    const pt = getRelPct(e);
    const sx = startPtRef.current.x;
    const sy = startPtRef.current.y;
    setDraftBox({
      id: "draft",
      pageNum,
      xPct: Math.min(sx, pt.x),
      yPct: Math.min(sy, pt.y),
      wPct: Math.abs(pt.x - sx),
      hPct: Math.abs(pt.y - sy),
    });
  };

  const onPointerUp = () => {
    if (draftBox && draftBox.wPct > 0.8 && draftBox.hPct > 0.6) {
      setBoxes((prev) => [
        ...prev,
        { ...draftBox, id: `r-${Date.now()}-${Math.random()}` },
      ]);
    }
    startPtRef.current = null;
    setDraftBox(null);
  };

  const pageBoxes = boxes.filter((b) => b.pageNum === pageNum);

  const undoLastOnPage = () => {
    const idx = [...boxes].reverse().findIndex((b) => b.pageNum === pageNum);
    if (idx === -1) return;
    const realIdx = boxes.length - 1 - idx;
    setBoxes((prev) => prev.filter((_, i) => i !== realIdx));
  };

  const clearPageBoxes = () => {
    setBoxes((prev) => prev.filter((b) => b.pageNum !== pageNum));
  };

  const handleApplyRedactions = async () => {
    if (!bytes || !file) return;
    if (boxes.length === 0) {
      setError("Draw at least one black redaction box on the document first.");
      return;
    }

    setBusy(true);
    setError(null);
    setDoneMessage(null);

    try {
      const pdfjs = await getPdfJs();
      const pdf = await pdfjs.getDocument({ data: bytes.slice() }).promise;
      const srcDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const outDoc = await PDFDocument.create();

      const redactedPages = new Set(boxes.map((b) => b.pageNum));

      for (let i = 1; i <= pdf.numPages; i++) {
        if (!redactedPages.has(i)) {
          const [copied] = await outDoc.copyPages(srcDoc, [i - 1]);
          outDoc.addPage(copied);
          continue;
        }

        setProgress(`Permanently flattening redactions on page ${i}...`);
        const page = await pdf.getPage(i);
        const origViewport = page.getViewport({ scale: 1 });
        const renderViewport = page.getViewport({ scale: 2.0 });

        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context unavailable");

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport: renderViewport, canvas }).promise;

        // Burn solid black redaction boxes directly into the pixel buffer
        ctx.fillStyle = "#000000";
        const boxesForPage = boxes.filter((b) => b.pageNum === i);
        for (const box of boxesForPage) {
          ctx.fillRect(
            (box.xPct / 100) * canvas.width,
            (box.yPct / 100) * canvas.height,
            (box.wPct / 100) * canvas.width,
            (box.hPct / 100) * canvas.height
          );
        }

        const pngDataUrl = canvas.toDataURL("image/jpeg", 0.92);
        const imgBytes = await fetch(pngDataUrl).then((r) => r.arrayBuffer());
        const embedded = await outDoc.embedJpg(imgBytes);
        const newPage = outDoc.addPage([origViewport.width, origViewport.height]);
        newPage.drawImage(embedded, {
          x: 0,
          y: 0,
          width: origViewport.width,
          height: origViewport.height,
        });
      }

      await pdf.cleanup();
      const outBytes = await outDoc.save();
      downloadBytes(outBytes, `${stripExtension(file.name)}-redacted.pdf`);
      setDoneMessage(
        `Permanently burned ${boxes.length} redaction ${
          boxes.length === 1 ? "box" : "boxes"
        } across ${redactedPages.size} ${
          redactedPages.size === 1 ? "page" : "pages"
        }. Underlying text cannot be copied.`
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to redact PDF.");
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
          label="Select a PDF to permanently redact"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-800">
                <EyeOff className="h-3.5 w-3.5" />
                {boxes.length} redaction {boxes.length === 1 ? "box" : "boxes"}
              </span>
              <button
                type="button"
                onClick={undoLastOnPage}
                disabled={pageBoxes.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              >
                <Undo2 className="h-3.5 w-3.5" />
                Undo
              </button>
              <button
                type="button"
                onClick={clearPageBoxes}
                disabled={pageBoxes.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-rose-600 disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear Page
              </button>
            </div>

            <div className="flex items-center gap-3">
              {totalPages > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                    disabled={pageNum <= 1}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <span className="text-xs font-semibold text-slate-700">
                    {pageNum} / {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPageNum((p) => Math.min(totalPages, p + 1))}
                    disabled={pageNum >= totalPages}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setBytes(null);
                  setBoxes([]);
                  setPreviewUrl("");
                  setDoneMessage(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Change PDF
              </button>
            </div>
          </div>

          <p className="text-xs font-medium text-slate-500">
            Click and drag anywhere on the page below to draw permanent black redaction boxes over sensitive information.
          </p>

          <div
            ref={containerRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            className="signature-pad relative mx-auto max-w-2xl cursor-crosshair select-none overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
          >
            {previewUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt={`PDF page ${pageNum}`}
                  draggable={false}
                  className="w-full h-auto block pointer-events-none"
                />
                {pageBoxes.map((b) => (
                  <div
                    key={b.id}
                    style={{
                      left: `${b.xPct}%`,
                      top: `${b.yPct}%`,
                      width: `${b.wPct}%`,
                      height: `${b.hPct}%`,
                    }}
                    className="pointer-events-none absolute bg-black ring-1 ring-rose-500/80"
                  />
                ))}
                {draftBox && (
                  <div
                    style={{
                      left: `${draftBox.xPct}%`,
                      top: `${draftBox.yPct}%`,
                      width: `${draftBox.wPct}%`,
                      height: `${draftBox.hPct}%`,
                    }}
                    className="pointer-events-none absolute bg-black/80 ring-2 ring-rose-500"
                  />
                )}
              </>
            ) : (
              <div className="flex h-96 items-center justify-center text-sm text-slate-400">
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                Rendering page...
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">{progress}</span>
            <button
              type="button"
              onClick={handleApplyRedactions}
              disabled={busy || boxes.length === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Flattening Redactions..." : "Permanently Redact & Download"}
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
