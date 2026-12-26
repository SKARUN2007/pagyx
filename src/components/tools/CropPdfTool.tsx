"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import {
  Crop,
  Download,
  Loader2,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBytes,
  renderPdfPageToDataUrl,
  stripExtension,
} from "@/lib/pdf-utils";

export function CropPdfTool({
  defaultTop = 5,
  defaultBottom = 5,
  defaultLeft = 5,
  defaultRight = 5,
}: {
  defaultTop?: number;
  defaultBottom?: number;
  defaultLeft?: number;
  defaultRight?: number;
} = {}) {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const [previewUrl, setPreviewUrl] = useState("");

  // Crop percentages from each edge (0–60%)
  const [topPct, setTopPct] = useState(defaultTop);
  const [bottomPct, setBottomPct] = useState(defaultBottom);
  const [leftPct, setLeftPct] = useState(defaultLeft);
  const [rightPct, setRightPct] = useState(defaultRight);
  const [scope, setScope] = useState<"all" | "current">("all");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!bytes) return;
    let cancelled = false;
    renderPdfPageToDataUrl(bytes, pageNum, 1.0, "image/jpeg", 0.85)
      .then((res) => {
        if (!cancelled) {
          setPreviewUrl(res.dataUrl);
          setTotalPages(res.totalPages);
        }
      })
      .catch(() => {
        if (!cancelled) setError("Could not render PDF page preview.");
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
    setPageNum(1);
    setFile(f);
    setBytes(new Uint8Array(await f.arrayBuffer()));
  };

  const handleCrop = async () => {
    if (!bytes || !file) return;
    if (leftPct + rightPct >= 90 || topPct + bottomPct >= 90) {
      setError("Crop area is too small. Reduce the margin percentages.");
      return;
    }

    setBusy(true);
    setError(null);
    setDoneMessage(null);

    try {
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const pages = doc.getPages();
      const targetIndices =
        scope === "all" ? pages.map((_, i) => i) : [pageNum - 1];

      for (const idx of targetIndices) {
        const page = pages[idx];
        const { width, height } = page.getSize();
        const x = (leftPct / 100) * width;
        const y = (bottomPct / 100) * height;
        const cropW = width - ((leftPct + rightPct) / 100) * width;
        const cropH = height - ((topPct + bottomPct) / 100) * height;
        page.setCropBox(x, y, cropW, cropH);
        page.setMediaBox(x, y, cropW, cropH);
      }

      const outBytes = await doc.save();
      downloadBytes(outBytes, `${stripExtension(file.name)}-cropped.pdf`);
      setDoneMessage(
        scope === "all"
          ? `Cropped all ${pages.length} pages losslessly!`
          : `Cropped page ${pageNum} losslessly!`
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to crop PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to crop margins"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                <Crop className="h-4 w-4 text-lime-700" />
                Crop Margins
              </span>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setBytes(null);
                  setPreviewUrl("");
                  setDoneMessage(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Change PDF
              </button>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              {[
                { label: "Top margin", val: topPct, set: setTopPct },
                { label: "Bottom margin", val: bottomPct, set: setBottomPct },
                { label: "Left margin", val: leftPct, set: setLeftPct },
                { label: "Right margin", val: rightPct, set: setRightPct },
              ].map((ctrl) => (
                <div key={ctrl.label}>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>{ctrl.label}</span>
                    <span>{ctrl.val}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={ctrl.val}
                    onChange={(e) => ctrl.set(Number(e.target.value))}
                    className="w-full accent-lime-600"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setScope("all")}
                className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                  scope === "all"
                    ? "border-lime-600 bg-lime-50 text-lime-900"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                Apply to all {totalPages} pages
              </button>
              <button
                type="button"
                onClick={() => setScope("current")}
                className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                  scope === "current"
                    ? "border-lime-600 bg-lime-50 text-lime-900"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                Current page only (#{pageNum})
              </button>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2">
                <span className="text-xs font-semibold text-slate-600">
                  Preview page
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                    disabled={pageNum <= 1}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <span className="text-xs font-semibold text-slate-800">
                    {pageNum} / {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPageNum((p) => Math.min(totalPages, p + 1))}
                    disabled={pageNum >= totalPages}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleCrop}
              disabled={busy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lime-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-lime-800 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Cropping..." : "Crop & Download PDF"}
            </button>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-2 text-xs font-semibold text-slate-500">
              Live Crop Preview — darkened outer edges will be trimmed
            </p>
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              {previewUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt={`Page ${pageNum}`}
                    className="w-full h-auto block select-none"
                  />
                  {/* Shaded outer crop overlays */}
                  <div
                    style={{ height: `${topPct}%` }}
                    className="pointer-events-none absolute inset-x-0 top-0 bg-slate-900/45"
                  />
                  <div
                    style={{ height: `${bottomPct}%` }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 bg-slate-900/45"
                  />
                  <div
                    style={{
                      top: `${topPct}%`,
                      bottom: `${bottomPct}%`,
                      width: `${leftPct}%`,
                    }}
                    className="pointer-events-none absolute left-0 bg-slate-900/45"
                  />
                  <div
                    style={{
                      top: `${topPct}%`,
                      bottom: `${bottomPct}%`,
                      width: `${rightPct}%`,
                    }}
                    className="pointer-events-none absolute right-0 bg-slate-900/45"
                  />
                  {/* Kept region frame */}
                  <div
                    style={{
                      top: `${topPct}%`,
                      bottom: `${bottomPct}%`,
                      left: `${leftPct}%`,
                      right: `${rightPct}%`,
                    }}
                    className="pointer-events-none absolute border-2 border-dashed border-lime-400"
                  />
                </>
              ) : (
                <div className="flex h-96 items-center justify-center text-sm text-slate-400">
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Rendering preview...
                </div>
              )}
            </div>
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
