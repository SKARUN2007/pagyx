"use client";

import { useState } from "react";
import { PDFDocument } from "@cantoo/pdf-lib";
import {
  FileText,
  Lock,
  Loader2,
  CheckCircle2,
  RefreshCw,
  Eye,
  EyeOff,
} from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBytes, formatBytes, stripExtension } from "@/lib/pdf-utils";

export function ProtectPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [allowPrint, setAllowPrint] = useState(true);
  const [allowCopy, setAllowCopy] = useState(false);
  const [allowModify, setAllowModify] = useState(false);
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

  const handleProtect = async () => {
    if (!bytes || !file) return;
    if (!password) {
      setError("Please enter a password to encrypt the PDF.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);
    setError(null);
    setDoneMessage(null);

    try {
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      doc.encrypt({
        userPassword: password,
        ownerPassword: password,
        permissions: {
          printing: allowPrint ? "highResolution" : false,
          copying: allowCopy,
          modifying: allowModify,
          annotating: allowModify,
          fillingForms: allowModify,
        },
      });
      const outBytes = await doc.save();
      downloadBytes(outBytes, `${stripExtension(file.name)}-protected.pdf`);
      setDoneMessage("Encrypted with AES-256 and downloaded!");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to encrypt PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          label="Select a PDF to password-protect"
          onFilesSelected={handleSelect}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-5 w-5 text-slate-700 shrink-0" />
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
                setDoneMessage(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change file
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Set Password
              </label>
              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter strong password"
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
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Confirm Password
              </label>
              <input
                type={showPwd ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Document Permissions (AES-256 Encryption)
            </p>
            <div className="flex flex-wrap gap-5 pt-1 text-sm text-slate-700">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowPrint}
                  onChange={(e) => setAllowPrint(e.target.checked)}
                  className="h-4 w-4 accent-slate-900"
                />
                Allow printing
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowCopy}
                  onChange={(e) => setAllowCopy(e.target.checked)}
                  className="h-4 w-4 accent-slate-900"
                />
                Allow copying text
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowModify}
                  onChange={(e) => setAllowModify(e.target.checked)}
                  className="h-4 w-4 accent-slate-900"
                />
                Allow editing
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleProtect}
              disabled={busy || !password}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
              {busy ? "Encrypting..." : "Encrypt & Download PDF"}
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
