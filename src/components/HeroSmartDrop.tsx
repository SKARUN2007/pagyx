"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { PDFDocument } from "@cantoo/pdf-lib";
import { UploadCloud, ShieldCheck, FileText, ArrowRight, X } from "lucide-react";
import { formatBytes } from "@/lib/pdf-utils";
import { BespokeToolIcon } from "@/components/ToolIcons";
import { ToolIconName } from "@/lib/tools";

interface InspectedFile {
  name: string;
  size: number;
  pages: number;
  encrypted: boolean;
}

const HERO_DOCK: { slug: string; label: string; icon: ToolIconName }[] = [
  { slug: "merge-pdf", label: "Merge PDF", icon: "Combine" },
  { slug: "compress-pdf-to-200kb", label: "Compress", icon: "Minimize2" },
  { slug: "redact-pdf", label: "Redact", icon: "EyeOff" },
  { slug: "pdf-to-word", label: "PDF to Word", icon: "FileText" },
  { slug: "strip-exif", label: "Strip GPS", icon: "ImgExif" },
  { slug: "qr-generator", label: "QR Code", icon: "QrCode" },
];

export function HeroSmartDrop() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [info, setInfo] = useState<InspectedFile | null>(null);

  const inspectFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      let pages = 0;
      let encrypted = false;
      try {
        const doc = await PDFDocument.load(bytes);
        pages = doc.getPageCount();
      } catch {
        encrypted = true;
        try {
          const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
          pages = doc.getPageCount();
        } catch {
          pages = 0;
        }
      }
      setInfo({ name: file.name, size: file.size, pages, encrypted });
    } catch {
      setInfo(null);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-3xl">
      <div className="rounded-[28px] border border-slate-200/90 bg-white/95 p-3.5 sm:p-4 shadow-2xl shadow-indigo-950/[0.08] backdrop-blur-xl">
        {!info ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              inspectFile(e.dataTransfer.files?.[0]);
            }}
            onClick={() => inputRef.current?.click()}
            className={`group cursor-pointer rounded-2xl border-2 border-dashed px-6 py-6 transition-all duration-200 ${
              dragging
                ? "border-indigo-500 bg-indigo-50/70 scale-[1.005]"
                : "border-slate-200 bg-slate-50/70 hover:border-indigo-300 hover:bg-indigo-50/40"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => inspectFile(e.target.files?.[0])}
            />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-600/25 transition-transform duration-200 group-hover:scale-105">
                  <UploadCloud className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-slate-900">
                    Drop any PDF here to inspect locally
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Instant page count &amp; size check in browser memory — 0 bytes leave your device
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition group-hover:bg-indigo-600">
                Choose File
              </span>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-left">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-950">
                    {info.name}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {info.pages > 0 ? `${info.pages} pages · ` : ""}
                    {formatBytes(info.size)} ·{" "}
                    <span className="text-emerald-700 font-semibold">
                      0 B uploaded
                    </span>
                    {info.encrypted && " · Password Protected"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInfo(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white hover:text-slate-700"
                aria-label="Clear file"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(info.encrypted
                ? [{ href: "/tools/unlock-pdf", label: "Unlock PDF" }]
                : [
                    { href: "/tools/compress-pdf", label: "Compress" },
                    { href: "/tools/redact-pdf", label: "Redact" },
                    { href: "/tools/organize-pdf", label: "Organize Pages" },
                    { href: "/tools/sign-pdf", label: "Sign" },
                    { href: "/tools/pdf-to-word", label: "To Word (.docx)" },
                    { href: "/tools/protect-pdf", label: "AES-256 Lock" },
                  ]
              ).map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-600 transition"
                >
                  {action.label}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Inspected strictly in local memory — zero network traffic generated.
            </div>
          </div>
        )}

        {/* Colorful Bespoke Tool Icon Dock */}
        <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
          {HERO_DOCK.map((item) => (
            <Link
              key={item.slug}
              href={`/tools/${item.slug}`}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/70 px-2 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-md hover:shadow-indigo-950/[0.06]"
            >
              <BespokeToolIcon
                name={item.icon}
                className="h-10 w-10 drop-shadow-sm transition-transform duration-200 group-hover:scale-110"
              />
              <span className="text-[11px] font-bold text-slate-700 group-hover:text-indigo-700 transition">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
