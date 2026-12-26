"use client";

import { useState } from "react";
import JSZip from "jszip";
import { Download, Loader2, CheckCircle2, Trash2 } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/pdf-utils";

export function ConvertImageTool({
  defaultFormat = "png",
}: {
  defaultFormat?: "jpeg" | "png" | "webp";
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [format, setFormat] = useState<"jpeg" | "png" | "webp">(defaultFormat);
  const [busy, setBusy] = useState(false);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  const handleConvert = async () => {
    if (files.length === 0) return;
    setBusy(true);
    setDoneMsg(null);
    const mime =
      format === "jpeg"
        ? "image/jpeg"
        : format === "png"
        ? "image/png"
        : "image/webp";
    const ext = format === "jpeg" ? "jpg" : format;

    try {
      const converted: { name: string; blob: Blob }[] = [];
      for (const file of files) {
        const bitmap = await createImageBitmap(file);
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const ctx = canvas.getContext("2d")!;
        if (format === "jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(bitmap, 0, 0);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, mime, 0.92)
        );
        if (blob) {
          converted.push({ name: `${stripExtension(file.name)}.${ext}`, blob });
        }
      }

      if (converted.length === 1) {
        downloadBlob(converted[0].blob, converted[0].name);
      } else if (converted.length > 1) {
        const zip = new JSZip();
        converted.forEach((c) => zip.file(c.name, c.blob));
        const zipBlob = await zip.generateAsync({ type: "blob" });
        downloadBlob(zipBlob, `converted-${ext}-${converted.length}.zip`);
      }
      setDoneMsg(
        `Converted ${converted.length} ${
          converted.length === 1 ? "image" : "images"
        } to ${ext.toUpperCase()}!`
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/*,.png,.jpg,.jpeg,.webp,.gif,.bmp"
        multiple
        label="Select images to convert format"
        onFilesSelected={(incoming) => {
          setFiles((prev) => [...prev, ...incoming]);
          setDoneMsg(null);
        }}
      />

      {files.length > 0 && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
              Convert To Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["png", "jpeg", "webp"] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`rounded-xl border py-2.5 text-xs sm:text-sm font-semibold uppercase transition ${
                    format === fmt
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {fmt === "jpeg" ? "JPG" : fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-slate-700">
              {files.length} {files.length === 1 ? "image" : "images"} (
              {formatBytes(files.reduce((a, f) => a + f.size, 0))})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFiles([]);
                  setDoneMsg(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
              <button
                type="button"
                onClick={handleConvert}
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                {busy ? "Converting..." : `Convert to ${format === "jpeg" ? "JPG" : format.toUpperCase()}`}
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
