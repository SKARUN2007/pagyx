"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import {
  Download,
  Loader2,
  CheckCircle2,
  RefreshCw,
  Eraser,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBytes,
  renderPdfPageToDataUrl,
  stripExtension,
} from "@/lib/pdf-utils";

export function SignPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const [pagePreview, setPagePreview] = useState<string>("");

  const [sigMode, setSigMode] = useState<"draw" | "type">("draw");
  const [typedName, setTypedName] = useState("");
  const [inkColor, setInkColor] = useState("#0f172a");
  const [posX, setPosX] = useState(65); // percentage from left
  const [posY, setPosY] = useState(82); // percentage from top
  const [sigWidthPct, setSigWidthPct] = useState(24);
  const [hasDrawn, setHasDrawn] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    if (!bytes) return;
    let cancelled = false;
    renderPdfPageToDataUrl(bytes, pageNum, 1.0, "image/jpeg", 0.85)
      .then((res) => {
        if (!cancelled) {
          setPagePreview(res.dataUrl);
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
    setPageNum(1);
    setFile(f);
    setBytes(new Uint8Array(await f.arrayBuffer()));
  };

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawingRef.current = true;
    setHasDrawn(true);
    const pt = getPoint(e);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const onPointerUp = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const buildSignaturePngBytes = async (): Promise<ArrayBuffer> => {
    if (sigMode === "draw") {
      const canvas = canvasRef.current;
      if (!canvas || !hasDrawn) {
        throw new Error("Please draw your signature first.");
      }
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (!blob) throw new Error("Could not export signature.");
      return blob.arrayBuffer();
    } else {
      if (!typedName.trim()) {
        throw new Error("Please type your signature first.");
      }
      const c = document.createElement("canvas");
      c.width = 600;
      c.height = 180;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = inkColor;
      ctx.font = "italic 64px Georgia, 'Times New Roman', serif";
      ctx.textBaseline = "middle";
      ctx.fillText(typedName.trim(), 24, 95);
      const blob = await new Promise<Blob | null>((resolve) =>
        c.toBlob(resolve, "image/png")
      );
      if (!blob) throw new Error("Could not export signature.");
      return blob.arrayBuffer();
    }
  };

  const handleSign = async () => {
    if (!bytes || !file) return;
    setBusy(true);
    setError(null);
    setDoneMessage(null);

    try {
      const sigPng = await buildSignaturePngBytes();
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const embeddedSig = await doc.embedPng(sigPng);
      const page = doc.getPage(pageNum - 1);
      const { width, height } = page.getSize();

      const drawW = (sigWidthPct / 100) * width;
      const drawH = (embeddedSig.height / embeddedSig.width) * drawW;
      const x = (posX / 100) * width - drawW / 2;
      // PDF y-axis is from bottom
      const y = height - (posY / 100) * height - drawH / 2;

      page.drawImage(embeddedSig, {
        x: Math.max(0, Math.min(width - drawW, x)),
        y: Math.max(0, Math.min(height - drawH, y)),
        width: drawW,
        height: drawH,
      });

      const outBytes = await doc.save();
      downloadBytes(outBytes, `${stripExtension(file.name)}-signed.pdf`);
      setDoneMessage(`Signed page ${pageNum} and downloaded!`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to sign PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to sign"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Signature creator & controls */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between">
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                {(["draw", "type"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSigMode(m)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                      sigMode === m
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600"
                    }`}
                  >
                    {m} Signature
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setBytes(null);
                  setPagePreview("");
                  setDoneMessage(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Change PDF
              </button>
            </div>

            {sigMode === "draw" ? (
              <div className="space-y-2">
                <div className="relative rounded-2xl border border-slate-300 bg-white overflow-hidden">
                  <canvas
                    ref={canvasRef}
                    width={520}
                    height={170}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerLeave={onPointerUp}
                    className="signature-pad w-full h-36 cursor-crosshair"
                  />
                  {!hasDrawn && (
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                      Draw your signature here
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {["#0f172a", "#1d4ed8", "#dc2626"].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setInkColor(c)}
                        style={{ backgroundColor: c }}
                        className={`h-5 w-5 rounded-full ring-offset-2 ${
                          inkColor === c ? "ring-2 ring-slate-900" : ""
                        }`}
                        aria-label={`Ink color ${c}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600"
                  >
                    <Eraser className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <input
                  type="text"
                  value={typedName}
                  onChange={(e) => setTypedName(e.target.value)}
                  placeholder="Type your full name..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg italic font-serif text-slate-900"
                  style={{ color: inkColor }}
                />
                <div className="flex items-center gap-2">
                  {["#0f172a", "#1d4ed8", "#dc2626"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setInkColor(c)}
                      style={{ backgroundColor: c }}
                      className={`h-5 w-5 rounded-full ring-offset-2 ${
                        inkColor === c ? "ring-2 ring-slate-900" : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">
                  Page to sign
                </label>
                <div className="flex items-center gap-2">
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
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Horizontal position ({posX}%)
                </label>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={posX}
                  onChange={(e) => setPosX(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Vertical position ({posY}%)
                </label>
                <input
                  type="range"
                  min={10}
                  max={92}
                  value={posY}
                  onChange={(e) => setPosY(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Signature width ({sigWidthPct}%)
                </label>
                <input
                  type="range"
                  min={12}
                  max={45}
                  value={sigWidthPct}
                  onChange={(e) => setSigWidthPct(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSign}
              disabled={busy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Signing PDF..." : "Sign & Download PDF"}
            </button>
          </div>

          {/* Right: Live PDF Page Placement Preview */}
          <div className="lg:col-span-7">
            <p className="mb-2 text-xs font-semibold text-slate-500">
              Placement Preview — click anywhere on the page to position your signature
            </p>
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                const ny = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                setPosX(Math.max(10, Math.min(90, nx)));
                setPosY(Math.max(8, Math.min(92, ny)));
              }}
              className="relative cursor-crosshair overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
            >
              {pagePreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={pagePreview}
                  alt={`PDF Page ${pageNum}`}
                  className="w-full h-auto block select-none"
                />
              ) : (
                <div className="flex h-96 items-center justify-center text-slate-400 text-sm">
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Rendering preview...
                </div>
              )}

              {/* Placement indicator */}
              {pagePreview && (
                <div
                  style={{
                    left: `${posX}%`,
                    top: `${posY}%`,
                    width: `${sigWidthPct}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className="pointer-events-none absolute rounded-lg border-2 border-dashed border-blue-600 bg-blue-500/10 px-2 py-2 text-center"
                >
                  <span
                    className="block truncate text-xs font-serif italic font-semibold"
                    style={{ color: inkColor }}
                  >
                    {sigMode === "type" && typedName.trim()
                      ? typedName.trim()
                      : "Signature Here"}
                  </span>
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
