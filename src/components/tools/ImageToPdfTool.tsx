"use client";

import { useState } from "react";
import { PDFDocument, PageSizes } from "@cantoo/pdf-lib";
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Download,
  Loader2,
  CheckCircle2,
  Plus,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBytes, formatBytes } from "@/lib/pdf-utils";

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
}

type PageSizeMode = "fit" | "a4" | "letter";

async function fileToJpgOrPngBytes(
  file: File
): Promise<{ type: "png" | "jpg"; bytes: ArrayBuffer }> {
  const mime = file.type.toLowerCase();
  if (mime === "image/png") {
    return { type: "png", bytes: await file.arrayBuffer() };
  }
  if (mime === "image/jpeg" || mime === "image/jpg") {
    return { type: "jpg", bytes: await file.arrayBuffer() };
  }
  // Convert WebP or other browser-supported formats via canvas to PNG
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.drawImage(bitmap, 0, 0);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png")
  );
  if (!blob) throw new Error("Could not convert image");
  return { type: "png", bytes: await blob.arrayBuffer() };
}

export function ImageToPdfTool() {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<PageSizeMode>("a4");
  const [margin, setMargin] = useState<number>(24);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const handleAdd = (files: File[]) => {
    setError(null);
    setDoneMessage(null);
    const next = files.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setItems((prev) => [...prev, ...next]);
  };

  const move = (idx: number, delta: number) => {
    const next = [...items];
    const target = idx + delta;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setItems(next);
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleCreate = async () => {
    if (items.length === 0) return;
    setBusy(true);
    setError(null);
    setDoneMessage(null);

    try {
      const pdfDoc = await PDFDocument.create();

      for (const item of items) {
        const { type, bytes } = await fileToJpgOrPngBytes(item.file);
        const embedded =
          type === "png"
            ? await pdfDoc.embedPng(bytes)
            : await pdfDoc.embedJpg(bytes);

        const imgW = embedded.width;
        const imgH = embedded.height;

        if (pageSize === "fit") {
          const page = pdfDoc.addPage([imgW + margin * 2, imgH + margin * 2]);
          page.drawImage(embedded, {
            x: margin,
            y: margin,
            width: imgW,
            height: imgH,
          });
        } else {
          const [pw, ph] =
            pageSize === "a4" ? PageSizes.A4 : PageSizes.Letter;
          const isLandscape = imgW > imgH;
          const pageW = isLandscape ? ph : pw;
          const pageH = isLandscape ? pw : ph;
          const page = pdfDoc.addPage([pageW, pageH]);

          const availW = Math.max(10, pageW - margin * 2);
          const availH = Math.max(10, pageH - margin * 2);
          const ratio = Math.min(availW / imgW, availH / imgH);
          const drawW = imgW * ratio;
          const drawH = imgH * ratio;

          page.drawImage(embedded, {
            x: (pageW - drawW) / 2,
            y: (pageH - drawH) / 2,
            width: drawW,
            height: drawH,
          });
        }
      }

      const outBytes = await pdfDoc.save();
      downloadBytes(outBytes, `images-to-pdf-${items.length}.pdf`);
      setDoneMessage(
        `Created PDF with ${items.length} ${items.length === 1 ? "page" : "pages"} (${formatBytes(
          outBytes.byteLength
        )}).`
      );
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Failed to create PDF from images."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        multiple
        label={
          items.length === 0
            ? "Select JPG, PNG, or WebP images"
            : "Add more images"
        }
        onFilesSelected={handleAdd}
      />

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

      {items.length > 0 && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Page Size
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "a4", label: "A4" },
                    { id: "letter", label: "US Letter" },
                    { id: "fit", label: "Fit Image" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPageSize(opt.id)}
                    className={`rounded-lg border py-2 text-xs font-semibold transition ${
                      pageSize === opt.id
                        ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Margin ({margin}px)
              </label>
              <input
                type="range"
                min={0}
                max={64}
                step={8}
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-2.5 space-y-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.previewUrl}
                  alt={item.file.name}
                  className="h-32 w-full rounded-lg object-cover bg-slate-100"
                />
                <p className="truncate text-xs font-medium text-slate-700">
                  {idx + 1}. {item.file.name}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => move(idx, -1)}
                      disabled={idx === 0}
                      className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(idx, 1)}
                      disabled={idx === items.length - 1}
                      className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              <Plus className="h-4 w-4" />
              Add images
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files) handleAdd(Array.from(e.target.files));
                  e.target.value = "";
                }}
              />
            </label>
            <button
              type="button"
              onClick={handleCreate}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {busy ? "Creating PDF..." : "Convert & Download PDF"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
