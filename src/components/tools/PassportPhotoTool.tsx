"use client";

import { useState, useRef, useEffect } from "react";
import { Download, RefreshCw, CheckCircle2, Grid2x2 } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/pdf-utils";

interface PassportPreset {
  id: string;
  label: string;
  sub: string;
  wPx: number; // at 300 DPI
  hPx: number;
}

const PRESETS: PassportPreset[] = [
  { id: "india-uk-eu", label: "India / UK / Schengen", sub: "35 × 45 mm (413 × 531 px)", wPx: 413, hPx: 531 },
  { id: "us-visa", label: "US Passport / Visa", sub: "2 × 2 in (600 × 600 px)", wPx: 600, hPx: 600 },
  { id: "pan-card", label: "India PAN / Portal", sub: "25 × 35 mm (295 × 413 px)", wPx: 295, hPx: 413 },
  { id: "id-square", label: "Square Profile / ID", sub: "500 × 500 px", wPx: 500, hPx: 500 },
];

const BG_COLORS = [
  { label: "Pure White", value: "#ffffff" },
  { label: "Light Blue", value: "#e0f2fe" },
  { label: "Soft Gray", value: "#f1f5f9" },
];

export function PassportPhotoTool() {
  const [file, setFile] = useState<File | null>(null);
  const [imgObj, setImgObj] = useState<HTMLImageElement | null>(null);
  const [preset, setPreset] = useState<PassportPreset>(PRESETS[0]);
  const [zoom, setZoom] = useState(1.1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [showGuide, setShowGuide] = useState(true);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleSelect = (files: File[]) => {
    const f = files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setFile(f);
      setImgObj(img);
      setZoom(1.1);
      setOffsetX(0);
      setOffsetY(0);
      setDoneMsg(null);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const renderSinglePhoto = (canvas: HTMLCanvasElement, drawGuides: boolean) => {
    if (!imgObj) return;
    canvas.width = preset.wPx;
    canvas.height = preset.hPx;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const coverScale = Math.max(
      canvas.width / imgObj.width,
      canvas.height / imgObj.height
    );
    const drawW = imgObj.width * coverScale * zoom;
    const drawH = imgObj.height * coverScale * zoom;
    const dx = (canvas.width - drawW) / 2 + (offsetX / 100) * canvas.width;
    const dy = (canvas.height - drawH) / 2 + (offsetY / 100) * canvas.height;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(imgObj, dx, dy, drawW, drawH);

    if (drawGuides) {
      ctx.save();
      ctx.strokeStyle = "rgba(79, 70, 229, 0.55)";
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(
        canvas.width / 2,
        canvas.height * 0.42,
        canvas.width * 0.28,
        canvas.height * 0.3,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();
    }
  };

  useEffect(() => {
    if (previewCanvasRef.current && imgObj) {
      renderSinglePhoto(previewCanvasRef.current, showGuide);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imgObj, preset, zoom, offsetX, offsetY, bgColor, showGuide]);

  const handleDownloadSingle = async () => {
    if (!file || !imgObj) return;
    const outCanvas = document.createElement("canvas");
    renderSinglePhoto(outCanvas, false);

    // Ensure under 200KB for strict govt/visa portals
    let quality = 0.92;
    let blob: Blob | null = null;
    for (let attempt = 0; attempt < 5; attempt++) {
      blob = await new Promise<Blob | null>((res) =>
        outCanvas.toBlob(res, "image/jpeg", quality)
      );
      if (blob && blob.size <= 195 * 1024) break;
      quality -= 0.12;
    }

    if (blob) {
      downloadBlob(
        blob,
        `${stripExtension(file.name)}-${preset.id}-passport.jpg`
      );
      setDoneMsg(
        `Downloaded ${preset.wPx}×${preset.hPx}px passport photo (${formatBytes(blob.size)})!`
      );
    }
  };

  const handleDownload4x6Sheet = async () => {
    if (!file || !imgObj) return;
    const single = document.createElement("canvas");
    renderSinglePhoto(single, false);

    // 4x6 inch printable sheet at 300 DPI = 1800 x 1200 px (landscape)
    const sheet = document.createElement("canvas");
    sheet.width = 1800;
    sheet.height = 1200;
    const ctx = sheet.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, sheet.width, sheet.height);

    const gap = 24;
    const cols = Math.max(1, Math.floor((sheet.width - gap) / (preset.wPx + gap)));
    const rows = Math.max(1, Math.floor((sheet.height - gap) / (preset.hPx + gap)));
    const totalW = cols * preset.wPx + (cols - 1) * gap;
    const totalH = rows * preset.hPx + (rows - 1) * gap;
    const startX = Math.floor((sheet.width - totalW) / 2);
    const startY = Math.floor((sheet.height - totalH) / 2);

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * (preset.wPx + gap);
        const y = startY + r * (preset.hPx + gap);
        ctx.drawImage(single, x, y);
        ctx.strokeRect(x, y, preset.wPx, preset.hPx);
      }
    }

    const blob = await new Promise<Blob | null>((res) =>
      sheet.toBlob(res, "image/jpeg", 0.94)
    );
    if (blob) {
      downloadBlob(
        blob,
        `${stripExtension(file.name)}-4x6-print-sheet-${cols * rows}photos.jpg`
      );
      setDoneMsg(
        `Downloaded 4×6" printable sheet with ${cols * rows} photos (${formatBytes(blob.size)})!`
      );
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          label="Select a portrait photo to create passport / visa photos locally"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Live Preview */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 p-6">
            <canvas
              ref={previewCanvasRef}
              className="max-h-[360px] w-auto rounded-lg shadow-md border border-slate-300 bg-white"
            />
            <label className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={showGuide}
                onChange={(e) => setShowGuide(e.target.checked)}
                className="h-3.5 w-3.5 accent-indigo-600"
              />
              Show face alignment guide (not included in download)
            </label>
          </div>

          {/* Controls */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-slate-900">Passport Standard</p>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setImgObj(null);
                  setDoneMsg(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Change photo
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPreset(p)}
                  className={`rounded-xl border p-3 text-left transition ${
                    preset.id === p.id
                      ? "border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900">{p.label}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{p.sub}</p>
                </button>
              ))}
            </div>

            <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Zoom</span>
                  <span>{Math.round(zoom * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.6}
                  max={2.4}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Horizontal</span>
                    <span>{offsetX}%</span>
                  </div>
                  <input
                    type="range"
                    min={-40}
                    max={40}
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Vertical</span>
                    <span>{offsetY}%</span>
                  </div>
                  <input
                    type="range"
                    min={-40}
                    max={40}
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-1.5">
                  Canvas Backdrop
                </p>
                <div className="flex gap-2">
                  {BG_COLORS.map((bg) => (
                    <button
                      key={bg.value}
                      type="button"
                      onClick={() => setBgColor(bg.value)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        bgColor === bg.value
                          ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                          : "border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleDownloadSingle}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                <Download className="h-4 w-4" />
                Single Photo (&lt;200KB)
              </button>
              <button
                type="button"
                onClick={handleDownload4x6Sheet}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Grid2x2 className="h-4 w-4" />
                4×6&quot; Printable Sheet
              </button>
            </div>
          </div>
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
