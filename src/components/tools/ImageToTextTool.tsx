"use client";

import { useState, useEffect } from "react";
import {
  ScanText,
  Copy,
  Check,
  Download,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/pdf-utils";
import { OCR_LANGUAGES, OCR_LANGUAGE_GROUPS } from "@/lib/pdf-to-docx";

export function ImageToTextTool() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [text, setText] = useState("");
  const [ocrLang, setOcrLang] = useState<string>("eng");
  const [status, setStatus] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runOcr = async (f: File, langOverride?: string) => {
    const lang = langOverride || ocrLang;
    setError(null);
    setText("");
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreviewUrl(url);
    setStatus(`Loading local OCR engine (${lang.toUpperCase()})...`);

    try {
      const { createWorker } = await import("tesseract.js");
      const worker = await createWorker(lang, 1, {
        logger: (m) => {
          if (m.status === "recognizing text" && typeof m.progress === "number") {
            setStatus(`Extracting text locally (${Math.round(m.progress * 100)}%)...`);
          }
        },
      });
      const { data } = await worker.recognize(f);
      await worker.terminate();
      setText(data.text.trim());
    } catch {
      setError("Could not run local OCR on this image. Please try another PNG/JPG.");
    } finally {
      setStatus(null);
    }
  };

  // Support Ctrl+V / Cmd+V pasting screenshots directly
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const pastedFile = item.getAsFile();
          if (pastedFile) {
            runOcr(pastedFile);
            break;
          }
        }
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    downloadBlob(
      blob,
      `${file ? stripExtension(file.name) : "extracted-text"}.txt`
    );
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <span className="text-xs font-semibold text-slate-700">OCR Language</span>
            <select
              value={ocrLang}
              onChange={(e) => setOcrLang(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900"
            >
              {OCR_LANGUAGE_GROUPS.map((group) => (
                <optgroup key={group} label={group}>
                  {OCR_LANGUAGES.filter((l) => l.group === group).map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <FileDropzone
            accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
            label="Drop a screenshot, receipt, or photo — or press Ctrl+V / Cmd+V to paste"
            onFilesSelected={(files) => files[0] && runOcr(files[0])}
          />
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              {previewUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt={file.name}
                  className="h-10 w-10 rounded-lg object-cover border border-slate-200"
                />
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500">
                  {wordCount.toLocaleString()} words extracted · {formatBytes(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (previewUrl) URL.revokeObjectURL(previewUrl);
                setFile(null);
                setPreviewUrl("");
                setText("");
                setError(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              New image
            </button>
          </div>

          {status ? (
            <div className="flex flex-col items-center justify-center py-14 gap-3 text-slate-600">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
              <p className="text-sm font-medium">{status}</p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt="Uploaded for OCR"
                    className="max-h-80 w-auto rounded-lg object-contain"
                  />
                </div>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={12}
                  placeholder="Extracted text will appear here..."
                  className="w-full rounded-2xl border border-slate-200 bg-white p-4 font-mono text-xs sm:text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={!text}
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copied ? "Copied!" : "Copy Text"}
                </button>
                <button
                  type="button"
                  disabled={!text}
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  Download .TXT
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          <ScanText className="inline h-4 w-4 mr-1.5" />
          {error}
        </div>
      )}
    </div>
  );
}
