"use client";

import { useState } from "react";
import Link from "next/link";
import { PDFDocument } from "@cantoo/pdf-lib";
import { ShieldAlert, ShieldCheck, ArrowRight, RefreshCw } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { formatBytes } from "@/lib/pdf-utils";

interface Report {
  fileName: string;
  size: number;
  kind: "pdf" | "image";
  findings: { label: string; value: string; risk?: boolean }[];
  actions: { href: string; label: string }[];
}

export function PrivacyInspector() {
  const [report, setReport] = useState<Report | null>(null);

  const inspect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;

    if (f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")) {
      const bytes = new Uint8Array(await f.arrayBuffer());
      let encrypted = false;
      let doc: PDFDocument | null = null;
      try {
        doc = await PDFDocument.load(bytes);
      } catch {
        encrypted = true;
        try {
          doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
        } catch {
          doc = null;
        }
      }

      const findings: Report["findings"] = [
        { label: "File Type", value: "PDF Document" },
        { label: "File Size", value: formatBytes(f.size) },
        { label: "Page Count", value: doc ? String(doc.getPageCount()) : "Encrypted" },
        { label: "Password Encrypted", value: encrypted ? "Yes (Protected)" : "No (Open)", risk: !encrypted },
      ];

      if (doc) {
        const author = doc.getAuthor();
        const creator = doc.getCreator();
        const producer = doc.getProducer();
        const title = doc.getTitle();
        if (author) findings.push({ label: "Hidden Author Name", value: author, risk: true });
        if (title) findings.push({ label: "Embedded Title", value: title, risk: true });
        if (creator) findings.push({ label: "Software Creator", value: creator, risk: true });
        if (producer) findings.push({ label: "PDF Producer", value: producer, risk: true });
        if (!author && !creator && !producer && !title) {
          findings.push({ label: "Hidden Metadata", value: "Clean — No author/software tags found" });
        }
      }

      setReport({
        fileName: f.name,
        size: f.size,
        kind: "pdf",
        findings,
        actions: [
          { href: "/tools/redact-pdf", label: "Permanently Redact Sensitive Info" },
          { href: "/tools/compress-pdf", label: "Strip Metadata & Compress" },
          { href: "/tools/protect-pdf", label: "Encrypt with AES-256 Password" },
        ],
      });
    } else {
      const bitmap = await createImageBitmap(f);
      const isJpg = f.type === "image/jpeg" || /\.(jpg|jpeg)$/i.test(f.name);
      const findings: Report["findings"] = [
        { label: "File Type", value: f.type || "Image" },
        { label: "Dimensions", value: `${bitmap.width} × ${bitmap.height} px` },
        { label: "File Size", value: formatBytes(f.size) },
        {
          label: "EXIF / GPS Risk",
          value: isJpg
            ? "High — JPG camera photos commonly contain GPS & device tags"
            : "Moderate — May contain embedded metadata chunks",
          risk: true,
        },
      ];
      setReport({
        fileName: f.name,
        size: f.size,
        kind: "image",
        findings,
        actions: [
          { href: "/tools/strip-exif", label: "Strip All EXIF & GPS Metadata" },
          { href: "/tools/compress-image", label: "Compress Image Locally" },
          { href: "/tools/resize-image", label: "Resize Photo" },
        ],
      });
    }
  };

  const riskCount = report ? report.findings.filter((f) => f.risk).length : 0;

  return (
    <div className="space-y-6">
      {!report ? (
        <FileDropzone
          accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp"
          label="Drop any PDF or Photo to inspect its hidden metadata locally"
          onFilesSelected={inspect}
        />
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              {riskCount > 0 ? (
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  <ShieldAlert className="h-6 w-6" />
                </div>
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <ShieldCheck className="h-6 w-6" />
                </div>
              )}
              <div>
                <h2 className="text-lg font-extrabold text-slate-950">
                  {report.fileName}
                </h2>
                <p className="text-xs font-semibold text-slate-500">
                  {riskCount > 0
                    ? `${riskCount} privacy items detected — inspected 100% locally`
                    : "Looks clean — inspected 100% locally"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setReport(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Inspect Another File
            </button>
          </div>

          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden">
            {report.findings.map((f) => (
              <div
                key={f.label}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-sm"
              >
                <span className="font-semibold text-slate-600">{f.label}</span>
                <span
                  className={`font-mono text-xs sm:text-sm font-bold ${
                    f.risk ? "text-amber-700" : "text-slate-900"
                  }`}
                >
                  {f.value}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Recommended 1-Click Actions
            </p>
            <div className="flex flex-wrap gap-2.5">
              {report.actions.map((a) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-600 transition"
                >
                  {a.label}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
