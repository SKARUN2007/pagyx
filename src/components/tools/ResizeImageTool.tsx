"use client";

import { useState } from "react";
import { Download, RefreshCw, CheckCircle2 } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, stripExtension } from "@/lib/pdf-utils";

const PRESETS = [
  { label: "Instagram Square", w: 1080, h: 1080 },
  { label: "YouTube Thumb", w: 1280, h: 720 },
  { label: "LinkedIn Banner", w: 1584, h: 396 },
  { label: "Passport (600×600)", w: 600, h: 600 },
];

export function ResizeImageTool() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lockRatio, setLockRatio] = useState(true);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    const bitmap = await createImageBitmap(f);
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setOrigW(bitmap.width);
    setOrigH(bitmap.height);
    setWidth(bitmap.width);
    setHeight(bitmap.height);
    setDoneMsg(null);
  };

  const onWidthChange = (val: number) => {
    const w = Math.max(1, val);
    setWidth(w);
    if (lockRatio && origW > 0) {
      setHeight(Math.max(1, Math.round((w / origW) * origH)));
    }
  };

  const onHeightChange = (val: number) => {
    const h = Math.max(1, val);
    setHeight(h);
    if (lockRatio && origH > 0) {
      setWidth(Math.max(1, Math.round((h / origH) * origW)));
    }
  };

  const handleDownload = async () => {
    if (!file) return;
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, 0, 0, width, height);
    const isPng = file.type === "image/png";
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, isPng ? "image/png" : "image/jpeg", 0.92)
    );
    if (blob) {
      downloadBlob(
        blob,
        `${stripExtension(file.name)}-${width}x${height}.${isPng ? "png" : "jpg"}`
      );
      setDoneMsg(`Resized to ${width} × ${height}px and downloaded!`);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="image/*,.png,.jpg,.jpeg,.webp"
          label="Select an image to resize"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt={file.name} className="h-10 w-10 rounded-lg object-cover border border-slate-200" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">{file.name}</p>
                <p className="text-xs text-slate-500">Original: {origW} × {origH}px</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setPreview("");
                setDoneMsg(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Width (px)</label>
              <input
                type="number"
                value={width}
                onChange={(e) => onWidthChange(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Height (px)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => onHeightChange(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={lockRatio}
              onChange={(e) => setLockRatio(e.target.checked)}
              className="h-4 w-4 accent-sky-600"
            />
            Lock aspect ratio
          </label>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setLockRatio(false);
                  setWidth(p.w);
                  setHeight(p.h);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:bg-sky-50"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              <Download className="h-4 w-4" />
              Resize &amp; Download
            </button>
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
