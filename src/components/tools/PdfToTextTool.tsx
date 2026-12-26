"use client";

import { useState } from "react";
import JSZip from "jszip";
import {
  FileText,
  Download,
  Copy,
  Check,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBlob,
  formatBytes,
  getPdfJs,
  stripExtension,
} from "@/lib/pdf-utils";

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function buildDocxBlob(pagesText: string[]): Promise<Blob> {
  const zip = new JSZip();

  zip.file(
    "[Content_Types].xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`
  );

  zip.file(
    "_rels/.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  const paragraphsXml: string[] = [];
  pagesText.forEach((pageText, idx) => {
    const lines = pageText.split(/\r?\n/);
    for (const line of lines) {
      paragraphsXml.push(
        `<w:p><w:r><w:t xml:space="preserve">${escapeXml(line)}</w:t></w:r></w:p>`
      );
    }
    if (idx < pagesText.length - 1) {
      paragraphsXml.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
    }
  });

  zip.file(
    "word/document.xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraphsXml.join("\n    ")}
    <w:sectPr/>
  </w:body>
</w:document>`
  );

  return zip.generateAsync({
    type: "blob",
    mimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
}

export function PdfToTextTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pagesText, setPagesText] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setBusy(true);
    setPagesText([]);
    setFile(f);

    try {
      const b = new Uint8Array(await f.arrayBuffer());
      const pdfjs = await getPdfJs();
      const pdf = await pdfjs.getDocument({ data: b.slice() }).promise;
      const extracted: string[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        let lastY: number | null = null;
        let line = "";
        const lines: string[] = [];

        for (const item of content.items) {
          if ("str" in item) {
            const y = Math.round(item.transform[5]);
            if (lastY !== null && Math.abs(y - lastY) > 4) {
              lines.push(line.trimEnd());
              line = "";
            }
            line += item.str + (item.hasEOL ? "\n" : " ");
            lastY = y;
          }
        }
        if (line.trim()) lines.push(line.trimEnd());
        extracted.push(lines.join("\n"));
      }
      await pdf.cleanup();
      setPagesText(extracted);
    } catch {
      setError("Could not extract text from this PDF. Ensure it is not password-protected.");
    } finally {
      setBusy(false);
    }
  };

  const fullText = pagesText
    .map((t, i) => `--- Page ${i + 1} ---\n${t}`)
    .join("\n\n");

  const wordCount = fullText.trim()
    ? fullText.trim().split(/\s+/).length
    : 0;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadTxt = () => {
    if (!file) return;
    const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
    downloadBlob(blob, `${stripExtension(file.name)}.txt`);
  };

  const handleDownloadDocx = async () => {
    if (!file || pagesText.length === 0) return;
    const blob = await buildDocxBlob(pagesText);
    downloadBlob(blob, `${stripExtension(file.name)}.docx`);
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to convert to Word (.docx) or Text"
          onFilesSelected={handleSelect}
        />
      ) : busy ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-500 gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm font-medium">Extracting text locally...</p>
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
                  {pagesText.length} {pagesText.length === 1 ? "page" : "pages"} ·{" "}
                  {wordCount.toLocaleString()} words · {formatBytes(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setPagesText([]);
                setError(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <textarea
            readOnly
            value={
              fullText.trim()
                ? fullText
                : "No selectable text found. This PDF may be a scanned image without an embedded text layer."
            }
            rows={12}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs sm:text-sm text-slate-800 focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-end gap-3">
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
            <button
              type="button"
              onClick={handleDownloadDocx}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Download className="h-4 w-4" />
              Download Word (.DOCX)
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
