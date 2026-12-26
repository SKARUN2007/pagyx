"use client";

import { useState } from "react";
import JSZip from "jszip";
import { ShieldCheck, Download, Loader2, CheckCircle2, Trash2 } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/pdf-utils";

export function StripExifTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  const handleClean = async () => {
    if (files.length === 0) return;
    setBusy(true);
    setDoneMsg(null);
    try {
      const cleaned: { name: string; blob: Blob }[] = [];
      for (const file of files) {
        const bitmap = await createImageBitmap(file);
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(bitmap, 0, 0);
        const isPng = file.type === "image/png";
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, isPng ? "image/png" : "image/jpeg", 0.95)
        );
        if (blob) {
          cleaned.push({
            name: `${stripExtension(file.name)}-clean.${isPng ? "png" : "jpg"}`,
            blob,
          });
        }
      }

      if (cleaned.length === 1) {
        downloadBlob(cleaned[0].blob, cleaned[0].name);
      } else if (cleaned.length > 1) {
        const zip = new JSZip();
        cleaned.forEach((c) => zip.file(c.name, c.blob));
        const zipBlob = await zip.generateAsync({ type: "blob" });
        downloadBlob(zipBlob, `exif-cleaned-${cleaned.length}-photos.zip`);
      }

      setDoneMsg(
        `Stripped all EXIF, GPS location & camera tags from ${cleaned.length} ${
          cleaned.length === 1 ? "photo" : "photos"
        }!`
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
        label="Select photos to strip hidden GPS & EXIF metadata"
        onFilesSelected={(incoming) => {
          setFiles((prev) => [...prev, ...incoming]);
          setDoneMsg(null);
        }}
      />

      {files.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <ShieldCheck className="h-4 w-4 text-rose-600" />
            {files.length} {files.length === 1 ? "photo" : "photos"} ready (
            {formatBytes(files.reduce((a, f) => a + f.size, 0))})
          </div>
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
              onClick={handleClean}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              {busy ? "Cleaning..." : "Strip Metadata & Download"}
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
