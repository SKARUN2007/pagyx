"use client";

import { useState } from "react";
import {
  FileText,
  Download,
  Copy,
  Check,
  Loader2,
  RefreshCw,
  Layers,
  AlignLeft,
  ScanText,
  LayoutPanelTop,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/pdf-utils";
import {
  extractStructuredPagesFromPdf,
  generateDocxFromPdf,
  OCR_LANGUAGES,
  OCR_LANGUAGE_GROUPS,
  runStructuredOcrOnPdf,
  type DocxExportMode,
  type StructuredPdfPage,
} from "@/lib/pdf-to-docx";

export function PdfToTextTool() {
  const [file, setFile] = useState<File | null>(null);
  const [fileBytes, setFileBytes] = useState<Uint8Array | null>(null);
  const [pages, setPages] = useState<StructuredPdfPage[]>([]);
  const [editedText, setEditedText] = useState("");
  const [docxMode, setDocxMode] = useState<DocxExportMode>("editable");
  const [ocrLang, setOcrLang] = useState<string>("eng");
  const [busy, setBusy] = useState(false);
  const [ocrStatus, setOcrStatus] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runOcr = async (bytes: Uint8Array, langOverride?: string) => {
    const lang = langOverride || ocrLang;
    setError(null);
    setOcrStatus(`Loading local OCR engine (${lang.toUpperCase()})...`);
    try {
      const ocrPages = await runStructuredOcrOnPdf(bytes, setOcrStatus, lang);
      setPages(ocrPages);
      const joined = ocrPages
        .map((p, idx) => `--- Page ${idx + 1} ---\n${p.plainText}`)
        .join("\n\n");
      setEditedText(joined);
      setDocxMode("editable");
    } catch {
      setDocxMode("layout");
      setError(
        "Local OCR could not finish. You can still download using 'Visual Layout Only' or click 'Run Local OCR' to retry."
      );
    } finally {
      setOcrStatus(null);
    }
  };

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setOcrStatus(null);
    setBusy(true);
    setPages([]);
    setEditedText("");
    setFile(f);

    try {
      const b = new Uint8Array(await f.arrayBuffer());
      setFileBytes(b);
      const { pages: extracted, totalChars } =
        await extractStructuredPagesFromPdf(b);
      setPages(extracted);
      setBusy(false);

      if (totalChars > 0) {
        const joined = extracted
          .map((p, idx) => `--- Page ${idx + 1} ---\n${p.plainText}`)
          .join("\n\n");
        setEditedText(joined);
        setDocxMode("editable");
      } else {
        setDocxMode("editable");
        await runOcr(b);
      }
    } catch {
      setError(
        "Could not read this PDF. Ensure it is a valid, non-password-protected PDF file."
      );
      setBusy(false);
    }
  };

  const hasText = editedText.trim().length > 0;
  const wordCount = hasText ? editedText.trim().split(/\s+/).length : 0;
  const tableRowCount = pages.reduce(
    (sum, p) => sum + p.rows.filter((r) => r.cells.length >= 2).length,
    0
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(editedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadTxt = () => {
    if (!file) return;
    const blob = new Blob([editedText], { type: "text/plain;charset=utf-8" });
    downloadBlob(blob, `${stripExtension(file.name)}.txt`);
  };

  const handleDownloadDocx = async () => {
    if (!file || !fileBytes || pages.length === 0) return;
    setExporting(true);
    setError(null);
    try {
      const blob = await generateDocxFromPdf({
        fileBytes,
        mode: docxMode,
        structuredPages: pages,
        editedText,
      });
      downloadBlob(blob, `${stripExtension(file.name)}.docx`);
    } catch {
      setError("Failed to generate Word (.docx) file. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="text-xs font-semibold text-slate-700">
              OCR Language <span className="font-normal text-slate-500">(for scanned / non-English PDFs like Tamil or Hindi)</span>
            </div>
            <select
              value={ocrLang}
              onChange={(e) => setOcrLang(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none"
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
            accept="application/pdf,.pdf"
            label="Select a PDF to convert to editable Word (.docx) or Text"
            onFilesSelected={handleSelect}
          />
          <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-800">100% Private Browser Conversion:</strong>{" "}
            Because your PDF is never uploaded to a cloud server,{" "}
            <strong className="text-slate-800">Editable Word (.DOCX)</strong> extracts clean
            editable text, headings, and tables locally (with automatic browser OCR for scanned
            PDFs—select Tamil, Hindi, or English above). Need to keep exact photos, signatures, or
            complex designs? Pick <strong className="text-slate-800">Text + Page Images</strong>{" "}
            or <strong className="text-slate-800">Visual Layout Only</strong> after loading your file.
          </p>
        </div>
      ) : busy ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-500 gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm font-medium">
            Analyzing PDF layout, tables &amp; fonts locally...
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-5 w-5 text-blue-600 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500">
                  {pages.length} {pages.length === 1 ? "page" : "pages"} ·{" "}
                  {wordCount.toLocaleString()} words
                  {tableRowCount > 0 ? ` · ${tableRowCount} table rows` : ""} ·{" "}
                  {formatBytes(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setFileBytes(null);
                setPages([]);
                setEditedText("");
                setOcrStatus(null);
                setError(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setDocxMode("editable")}
              className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                docxMode === "editable"
                  ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <AlignLeft className="mt-0.5 h-5 w-5 text-blue-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Editable Word (.DOCX)
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Rebuilds Word tables, font sizes, bold/italic, bullets &amp; alignment.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setDocxMode("hybrid")}
              className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                docxMode === "hybrid"
                  ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <LayoutPanelTop className="mt-0.5 h-5 w-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Text + Page Images
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Keeps original page visuals/signatures plus editable tables &amp; text below.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setDocxMode("layout")}
              className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                docxMode === "layout"
                  ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <Layers className="mt-0.5 h-5 w-5 text-indigo-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Visual Layout Only
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Fixed page images only — 100% exact original look (not text-editable).
                </p>
              </div>
            </button>
          </div>

          {!hasText && !ocrStatus && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-xs sm:text-sm text-amber-950">
              <div>
                <strong>Scanned / Image PDF detected:</strong> Run{" "}
                <strong>Local OCR</strong> to rebuild editable text &amp; columns inside your browser.
              </div>
              <button
                type="button"
                onClick={() => fileBytes && runOcr(fileBytes)}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
              >
                <ScanText className="h-4 w-4" />
                Run Local OCR (Make Editable)
              </button>
            </div>
          )}

          {ocrStatus && (
            <div className="flex items-center gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-900">
              <Loader2 className="h-4 w-4 animate-spin text-indigo-600 shrink-0" />
              {ocrStatus}
            </div>
          )}

          <div>
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="pdf-word-editor"
                className="text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Live Editable Preview (tabs represent multi-column table cells)
              </label>
              {!ocrStatus && fileBytes && (
                <div className="flex items-center gap-2">
                  <select
                    value={ocrLang}
                    onChange={(e) => {
                      const nextLang = e.target.value;
                      setOcrLang(nextLang);
                      runOcr(fileBytes, nextLang);
                    }}
                    aria-label="OCR Language"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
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
                  <button
                    type="button"
                    onClick={() => runOcr(fileBytes, ocrLang)}
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                  >
                    <ScanText className="h-3.5 w-3.5" />
                    Re-scan OCR
                  </button>
                </div>
              )}
            </div>
            <textarea
              id="pdf-word-editor"
              value={editedText}
              onChange={(e) => {
                setEditedText(e.target.value);
                if (e.target.value.trim().length > 0 && docxMode === "layout") {
                  setDocxMode("editable");
                }
              }}
              placeholder="Extracted text & columns appear here — you can edit before downloading Word (.DOCX)."
              rows={11}
              className="w-full rounded-2xl border border-slate-200 bg-white p-4 font-mono text-xs sm:text-sm text-slate-800 shadow-inner focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            {hasText && (
              <>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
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
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Download className="h-4 w-4" />
                  Download .TXT
                </button>
              </>
            )}
            <button
              type="button"
              disabled={
                exporting ||
                Boolean(ocrStatus) ||
                (docxMode === "editable" && !hasText)
              }
              onClick={handleDownloadDocx}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              {exporting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {exporting
                ? "Building .DOCX..."
                : docxMode === "hybrid"
                ? "Download Hybrid Word (.DOCX)"
                : docxMode === "editable"
                ? "Download Editable Word (.DOCX)"
                : "Download Layout Word (.DOCX)"}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}
    </div>
  );
}
