"use client";

import { useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import {
  FileText,
  Unlock,
  Loader2,
  CheckCircle2,
  RefreshCw,
  Eye,
  EyeOff,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBytes, formatBytes, stripExtension } from "@/lib/pdf-utils";

export function UnlockPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const handleSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setDoneMessage(null);
    setFile(f);
    setBytes(new Uint8Array(await f.arrayBuffer()));
  };

  const handleUnlock = async () => {
    if (!bytes || !file) return;
    setBusy(true);
    setError(null);
    setDoneMessage(null);

    try {
      const doc = await PDFDocument.load(bytes, {
        password: password || undefined,
      });
      // Copy pages into a fresh unencrypted document
      const clean = await PDFDocument.create();
      const copied = await clean.copyPages(doc, doc.getPageIndices());
      copied.forEach((p) => clean.addPage(p));
      const outBytes = await clean.save();
      downloadBytes(outBytes, `${stripExtension(file.name)}-unlocked.pdf`);
      setDoneMessage("Password removed and unlocked PDF downloaded!");
    } catch {
      setError(
        "Could not unlock this PDF. Double-check that the password is correct."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a password-protected PDF to unlock"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-5 w-5 text-fuchsia-600 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setBytes(null);
                setPassword("");
                setDoneMessage(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <div className="max-w-md space-y-2">
            <label className="block text-sm font-semibold text-slate-800">
              Current PDF Password
            </label>
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (leave blank if only restricted)"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-10 text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Toggle password visibility"
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Your password never leaves your browser.
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleUnlock}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-fuchsia-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-fuchsia-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Unlock className="h-4 w-4" />
              )}
              {busy ? "Unlocking..." : "Unlock & Download PDF"}
            </button>
          </div>
        </div>
      )}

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
    </div>
  );
}
