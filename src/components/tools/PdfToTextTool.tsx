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
  Layers,
  AlignLeft,
  ScanText,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  downloadBlob,
  formatBytes,
  getPdfJs,
  stripExtension,
} from "@/lib/pdf-utils";

interface ExtractedLine {
  text: string;
  isHeading: boolean;
}

interface ExtractedPage {
  lines: ExtractedLine[];
  rawText: string;
}

/**
 * Strips illegal XML 1.0 control characters (which cause Microsoft Word
 * "corrupt content" warnings) and escapes XML entities.
 */
function escapeXml(text: string): string {
  return text
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
        <w:sz w:val="22"/>
        <w:szCs w:val="22"/>
        <w:color w:val="1E293B"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="120" w:line="276" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr>
      <w:spacing w:before="240" w:after="120"/>
    </w:pPr>
    <w:rPr>
      <w:b/>
      <w:sz w:val="32"/>
      <w:szCs w:val="32"/>
      <w:color w:val="0F172A"/>
    </w:rPr>
  </w:style>
</w:styles>`;

const SECT_PR_XML = `<w:sectPr>
  <w:pgSz w:w="12240" w:h="15840"/>
  <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
</w:sectPr>`;

function parseEditedTextToPages(
  editedText: string,
  originalPages: ExtractedPage[]
): ExtractedPage[] {
  const headingSet = new Set<string>();
  for (const p of originalPages) {
    for (const l of p.lines) {
      if (l.isHeading) headingSet.add(l.text.trim());
    }
  }

  const pageChunks = editedText
    .split(/^--- Page \d+ ---\s*$/gm)
    .map((chunk) => chunk.trim())
    .filter((chunk, idx, arr) => chunk.length > 0 || arr.length === 1);

  return pageChunks.map((chunk) => {
    const lines: ExtractedLine[] = chunk
      .split(/\r?\n/)
      .map((line) => ({
        text: line,
        isHeading: headingSet.has(line.trim()),
      }));
    return { lines, rawText: chunk };
  });
}

async function buildEditableDocxBlob(pages: ExtractedPage[]): Promise<Blob> {
  const zip = new JSZip();

  zip.file(
    "[Content_Types].xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`
  );

  zip.file(
    "_rels/.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  zip.file(
    "word/_rels/document.xml.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
  );

  zip.file("word/styles.xml", STYLES_XML);

  const paragraphsXml: string[] = [];
  pages.forEach((page, idx) => {
    for (const line of page.lines) {
      const safe = escapeXml(line.text);
      if (line.isHeading) {
        paragraphsXml.push(
          `<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t xml:space="preserve">${safe}</w:t></w:r></w:p>`
        );
      } else {
        paragraphsXml.push(
          `<w:p><w:r><w:t xml:space="preserve">${safe}</w:t></w:r></w:p>`
        );
      }
    }
    if (idx < pages.length - 1) {
      paragraphsXml.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
    }
  });

  if (paragraphsXml.length === 0) {
    paragraphsXml.push(`<w:p><w:r><w:t></w:t></w:r></w:p>`);
  }

  zip.file(
    "word/document.xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraphsXml.join("\n    ")}
    ${SECT_PR_XML}
  </w:body>
</w:document>`
  );

  return zip.generateAsync({
    type: "blob",
    mimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
}

async function buildLayoutDocxBlob(fileBytes: Uint8Array): Promise<Blob> {
  const pdfjs = await getPdfJs();
  const pdf = await pdfjs.getDocument({ data: fileBytes.slice() }).promise;
  const zip = new JSZip();

  const relsEntries: string[] = [
    `<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`,
  ];
  const bodyEntries: string[] = [];

  const maxWidthEmu = 5943600;
  const maxHeightEmu = 8229600;

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1.75 });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) continue;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport, canvas }).promise;

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("Canvas export failed"))),
        "image/jpeg",
        0.88
      );
    });
    const imgBytes = new Uint8Array(await blob.arrayBuffer());
    const imgName = `page${i}.jpg`;
    const rId = `rIdImg${i}`;

    zip.file(`word/media/${imgName}`, imgBytes);
    relsEntries.push(
      `<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${imgName}"/>`
    );

    const aspect = canvas.height / canvas.width;
    let cx = maxWidthEmu;
    let cy = Math.round(cx * aspect);
    if (cy > maxHeightEmu) {
      cy = maxHeightEmu;
      cx = Math.round(cy / aspect);
    }

    bodyEntries.push(`<w:p>
      <w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr>
      <w:r>
        <w:drawing>
          <wp:inline distT="0" distB="0" distL="0" distR="0"
            xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
            <wp:extent cx="${cx}" cy="${cy}"/>
            <wp:docPr id="${i}" name="Page ${i}"/>
            <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
              <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                  <pic:nvPicPr>
                    <pic:cNvPr id="${i}" name="${imgName}"/>
                    <pic:cNvPicPr/>
                  </pic:nvPicPr>
                  <pic:blipFill>
                    <a:blip r:embed="${rId}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/>
                    <a:stretch><a:fillRect/></a:stretch>
                  </pic:blipFill>
                  <pic:spPr>
                    <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
                    <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                  </pic:spPr>
                </pic:pic>
              </a:graphicData>
            </a:graphic>
          </wp:inline>
        </w:drawing>
      </w:r>
    </w:p>`);

    if (i < pdf.numPages) {
      bodyEntries.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
    }
  }

  await pdf.cleanup();

  zip.file(
    "[Content_Types].xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`
  );

  zip.file(
    "_rels/.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  zip.file(
    "word/_rels/document.xml.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${relsEntries.join("\n  ")}
</Relationships>`
  );

  zip.file("word/styles.xml", STYLES_XML);

  zip.file(
    "word/document.xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${bodyEntries.join("\n    ")}
    ${SECT_PR_XML}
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
  const [fileBytes, setFileBytes] = useState<Uint8Array | null>(null);
  const [pages, setPages] = useState<ExtractedPage[]>([]);
  const [editedText, setEditedText] = useState("");
  const [docxMode, setDocxMode] = useState<"editable" | "layout">("editable");
  const [busy, setBusy] = useState(false);
  const [ocrStatus, setOcrStatus] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runOcrOnBytes = async (bytes: Uint8Array) => {
    setError(null);
    setOcrStatus("Scanned PDF detected — loading local OCR engine...");

    try {
      const [{ createWorker }, pdfjs] = await Promise.all([
        import("tesseract.js"),
        getPdfJs(),
      ]);

      const pdf = await pdfjs.getDocument({ data: bytes.slice() }).promise;
      let currentPage = 1;
      const totalPages = pdf.numPages;

      const worker = await createWorker("eng", 1, {
        logger: (m) => {
          if (m.status === "recognizing text" && typeof m.progress === "number") {
            setOcrStatus(
              `Reading scanned page ${currentPage} of ${totalPages} locally (${Math.round(
                m.progress * 100
              )}%)...`
            );
          }
        },
      });

      const ocrPages: ExtractedPage[] = [];
      for (let i = 1; i <= totalPages; i++) {
        currentPage = i;
        setOcrStatus(`Scanning page ${i} of ${totalPages} locally...`);
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;

        const {
          data: { text },
        } = await worker.recognize(canvas);

        const lines = text
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => ({ text: l, isHeading: false }));

        ocrPages.push({
          lines,
          rawText: lines.map((l) => l.text).join("\n"),
        });
      }

      await worker.terminate();
      await pdf.cleanup();

      setPages(ocrPages);
      const joined = ocrPages
        .map((p, idx) => `--- Page ${idx + 1} ---\n${p.rawText}`)
        .join("\n\n");
      setEditedText(joined);
      setDocxMode("editable");
    } catch {
      setDocxMode("layout");
      setError(
        "Local OCR could not finish. You can still download using 'Visual Layout (Image Pages)' or click 'Run Local OCR' to retry."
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
      const pdfjs = await getPdfJs();
      const pdf = await pdfjs.getDocument({ data: b.slice() }).promise;
      const extracted: ExtractedPage[] = [];
      let totalChars = 0;

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();

        type RawSpan = {
          str: string;
          x: number;
          y: number;
          width: number;
          fontSize: number;
        };

        const spans: RawSpan[] = [];
        for (const item of content.items) {
          if ("str" in item && item.str.length > 0) {
            const fontSize =
              Math.hypot(item.transform[0], item.transform[1]) || 11;
            spans.push({
              str: item.str,
              x: item.transform[4],
              y: item.transform[5],
              width: item.width || 0,
              fontSize,
            });
          }
        }

        const avgFont =
          spans.length > 0
            ? spans.reduce((sum, s) => sum + s.fontSize, 0) / spans.length
            : 11;

        const rowGroups: { y: number; spans: RawSpan[] }[] = [];
        for (const span of spans) {
          const existing = rowGroups.find(
            (g) => Math.abs(g.y - span.y) <= Math.max(4, span.fontSize * 0.4)
          );
          if (existing) {
            existing.spans.push(span);
          } else {
            rowGroups.push({ y: span.y, spans: [span] });
          }
        }

        rowGroups.sort((a, b) => b.y - a.y);

        const pageLines: ExtractedLine[] = [];
        for (const group of rowGroups) {
          group.spans.sort((a, b) => a.x - b.x);
          let text = "";
          let lastRight: number | null = null;
          let maxFont = 0;

          for (const s of group.spans) {
            if (s.fontSize > maxFont) maxFont = s.fontSize;
            if (lastRight !== null) {
              const gap = s.x - lastRight;
              const needsSpace =
                gap > s.fontSize * 0.16 &&
                !text.endsWith(" ") &&
                !s.str.startsWith(" ");
              if (needsSpace) text += " ";
            }
            text += s.str;
            lastRight = s.x + s.width;
          }

          const cleaned = text.replace(/\s+/g, " ").trim();
          if (cleaned) {
            totalChars += cleaned.length;
            pageLines.push({
              text: cleaned,
              isHeading: maxFont >= avgFont * 1.28 && cleaned.length <= 120,
            });
          }
        }

        extracted.push({
          lines: pageLines,
          rawText: pageLines.map((l) => l.text).join("\n"),
        });
      }

      await pdf.cleanup();
      setPages(extracted);
      setBusy(false);

      if (totalChars > 0) {
        const joined = extracted
          .map((p, idx) => `--- Page ${idx + 1} ---\n${p.rawText}`)
          .join("\n\n");
        setEditedText(joined);
        setDocxMode("editable");
      } else {
        // Automatically run local OCR for scanned/image-only PDFs so output is editable!
        setDocxMode("editable");
        await runOcrOnBytes(b);
      }
    } catch {
      setError(
        "Could not read this PDF. Ensure it is a valid, non-password-protected PDF file."
      );
      setBusy(false);
    }
  };

  const handleRunOcr = async () => {
    if (!fileBytes) return;
    await runOcrOnBytes(fileBytes);
  };

  const hasText = editedText.trim().length > 0;
  const wordCount = hasText ? editedText.trim().split(/\s+/).length : 0;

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
      const blob =
        docxMode === "layout"
          ? await buildLayoutDocxBlob(fileBytes)
          : await buildEditableDocxBlob(
              parseEditedTextToPages(editedText, pages)
            );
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
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to convert to editable Word (.docx) or Text"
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
                  {pages.length} {pages.length === 1 ? "page" : "pages"} ·{" "}
                  {wordCount.toLocaleString()} words · {formatBytes(file.size)}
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

          <div className="grid gap-3 sm:grid-cols-2">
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
                  Real editable text &amp; headings in Microsoft Word, Google Docs &amp; Apple Pages.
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
                  Visual Layout (Image Pages)
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Embeds pages as fixed images (not text-editable) to keep exact design.
                </p>
              </div>
            </button>
          </div>

          {!hasText && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-xs sm:text-sm text-amber-950">
              <div>
                <strong>Scanned / Image PDF detected:</strong> This PDF has no embedded text layer, so normal conversion embeds fixed images. Run{" "}
                <strong>Local OCR</strong> to extract real editable text inside your browser!
              </div>
              <button
                type="button"
                disabled={Boolean(ocrStatus)}
                onClick={handleRunOcr}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 disabled:opacity-60"
              >
                {ocrStatus ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ScanText className="h-4 w-4" />
                )}
                {ocrStatus ? "Running OCR..." : "Run Local OCR (Make Editable)"}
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
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="pdf-word-editor"
                className="text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Live Editable Preview (edits are included in your .DOCX download)
              </label>
              {hasText && !ocrStatus && (
                <button
                  type="button"
                  onClick={handleRunOcr}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  <ScanText className="h-3.5 w-3.5" />
                  Re-scan with OCR
                </button>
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
              placeholder="No embedded text found (scanned PDF). Click 'Run Local OCR (Make Editable)' above to read text from scanned pages, or type here."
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
              disabled={exporting || Boolean(ocrStatus) || (docxMode === "editable" && !hasText)}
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
