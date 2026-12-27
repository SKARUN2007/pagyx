"use client";

import { useState } from "react";
import {
  FileSpreadsheet,
  Download,
  Loader2,
  RefreshCw,
  CheckCircle2,
  ScanText,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/pdf-utils";
import {
  extractStructuredPagesFromPdf,
  runStructuredOcrOnPdf,
  type StructuredPdfPage,
} from "@/lib/pdf-to-docx";

function escapeCsvCell(val: string): string {
  const clean = val.replace(/\r?\n/g, " ").trim();
  if (/[",\n]/.test(clean)) {
    return `"${clean.replace(/"/g, '""')}"`;
  }
  return clean;
}

function escapeXml(text: string): string {
  return text
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSpreadsheetXml(rows: string[][]): string {
  const rowsXml = rows
    .map(
      (cols) =>
        `<Row>${cols
          .map((c) => {
            const trimmed = c.trim();
            const isNum = /^-?\d+(\.\d+)?$/.test(trimmed.replace(/,/g, ""));
            if (isNum && trimmed.length < 16) {
              return `<Cell><Data ss:Type="Number">${trimmed.replace(/,/g, "")}</Data></Cell>`;
            }
            return `<Cell><Data ss:Type="String">${escapeXml(trimmed)}</Data></Cell>`;
          })
          .join("")}</Row>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="Extracted Data">
    <Table>
      ${rowsXml}
    </Table>
  </Worksheet>
</Workbook>`;
}

export function PdfToExcelTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<StructuredPdfPage[]>([]);
  const [tablesOnly, setTablesOnly] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ocrStatus, setOcrStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setDoneMsg(null);
    setOcrStatus(null);
    setBusy(true);
    setPages([]);
    setFile(f);

    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const { pages: extracted, totalChars } =
        await extractStructuredPagesFromPdf(bytes);

      if (totalChars > 0) {
        setPages(extracted);
        const multiColCount = extracted.reduce(
          (sum, p) => sum + p.rows.filter((r) => r.cells.length >= 2).length,
          0
        );
        setTablesOnly(multiColCount >= 4);
      } else {
        setBusy(false);
        setOcrStatus("Scanned statement detected — running local OCR...");
        const ocrPages = await runStructuredOcrOnPdf(bytes, setOcrStatus);
        setPages(ocrPages);
        setOcrStatus(null);
      }
    } catch {
      setError("Could not read this PDF. Ensure it is not password-protected.");
    } finally {
      setBusy(false);
      setOcrStatus(null);
    }
  };

  const extractedRows: string[][] = [];
  pages.forEach((p, pageIdx) => {
    for (const r of p.rows) {
      if (tablesOnly && r.cells.length < 2) continue;
      const cols = r.cells.map((c) =>
        c.runs
          .map((run) => run.text)
          .join("")
          .trim()
      );
      if (cols.some(Boolean)) {
        extractedRows.push([`Page ${pageIdx + 1}`, ...cols]);
      }
    }
  });

  const maxCols = extractedRows.reduce((m, r) => Math.max(m, r.length), 1);

  const handleDownloadCsv = () => {
    if (!file || extractedRows.length === 0) return;
    const header = ["Page", ...Array.from({ length: maxCols - 1 }, (_, i) => `Column ${i + 1}`)];
    const csv = [header, ...extractedRows]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    downloadBlob(blob, `${stripExtension(file.name)}.csv`);
    setDoneMsg(`Exported ${extractedRows.length} rows to CSV (100% locally)!`);
  };

  const handleDownloadExcel = () => {
    if (!file || extractedRows.length === 0) return;
    const header = ["Page", ...Array.from({ length: maxCols - 1 }, (_, i) => `Column ${i + 1}`)];
    const xml = buildSpreadsheetXml([header, ...extractedRows]);
    const blob = new Blob([xml], { type: "application/vnd.ms-excel" });
    downloadBlob(blob, `${stripExtension(file.name)}.xls`);
    setDoneMsg(`Exported ${extractedRows.length} rows to Excel spreadsheet (.xls)!`);
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Drop a bank statement, invoice, or table PDF to export to Excel / CSV"
          onFilesSelected={handleSelect}
        />
      ) : busy || ocrStatus ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-500 gap-3">
          {ocrStatus ? (
            <ScanText className="h-8 w-8 animate-pulse text-emerald-600" />
          ) : (
            <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
          )}
          <p className="text-sm font-medium">
            {ocrStatus || "Detecting tables and columns locally..."}
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileSpreadsheet className="h-5 w-5 text-emerald-600 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500">
                  {pages.length} {pages.length === 1 ? "page" : "pages"} ·{" "}
                  {extractedRows.length} rows · {Math.max(1, maxCols - 1)} columns ·{" "}
                  {formatBytes(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setPages([]);
                setDoneMsg(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={tablesOnly}
                onChange={(e) => setTablesOnly(e.target.checked)}
                className="h-4 w-4 accent-emerald-600"
              />
              Extract multi-column table rows only (skip single-line headers)
            </label>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={extractedRows.length === 0}
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                Download .CSV
              </button>
              <button
                type="button"
                disabled={extractedRows.length === 0}
                onClick={handleDownloadExcel}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                Download Excel (.XLS)
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 font-semibold">
                <tr>
                  <th className="px-3 py-2.5 border-b border-slate-200">Page</th>
                  {Array.from({ length: Math.max(1, maxCols - 1) }, (_, idx) => (
                    <th key={idx} className="px-3 py-2.5 border-b border-slate-200">
                      Column {idx + 1}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {extractedRows.slice(0, 40).map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50">
                    {Array.from({ length: maxCols }, (_, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-3 py-2 text-slate-800 whitespace-nowrap max-w-[240px] truncate"
                      >
                        {row[cIdx] || ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {extractedRows.length > 40 && (
              <div className="bg-slate-50 px-4 py-2 text-center text-xs text-slate-500 border-t border-slate-200">
                Showing first 40 of {extractedRows.length} rows — all {extractedRows.length} rows are included in your CSV/Excel download.
              </div>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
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
