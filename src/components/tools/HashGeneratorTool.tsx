"use client";

import { useState } from "react";
import { Copy, Check, CheckCircle2, XCircle } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";

async function digestBuffer(buf: ArrayBuffer, algo: "SHA-256" | "SHA-384" | "SHA-512") {
  const hashBuf = await crypto.subtle.digest(algo, buf);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function HashGeneratorTool() {
  const [algo, setAlgo] = useState<"SHA-256" | "SHA-384" | "SHA-512">("SHA-256");
  const [text, setText] = useState("");
  const [hash, setHash] = useState("");
  const [sourceLabel, setSourceLabel] = useState("");
  const [expected, setExpected] = useState("");
  const [copied, setCopied] = useState(false);

  const hashText = async (val: string, a = algo) => {
    setText(val);
    if (!val) {
      setHash("");
      setSourceLabel("");
      return;
    }
    const enc = new TextEncoder().encode(val);
    setHash(await digestBuffer(enc.buffer, a));
    setSourceLabel("Text input");
  };

  const hashFile = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    const buf = await f.arrayBuffer();
    setHash(await digestBuffer(buf, algo));
    setSourceLabel(`File: ${f.name}`);
  };

  const isMatch =
    expected.trim() && hash && expected.trim().toLowerCase() === hash.toLowerCase();
  const isMismatch =
    expected.trim() && hash && expected.trim().toLowerCase() !== hash.toLowerCase();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-2">
        {(["SHA-256", "SHA-384", "SHA-512"] as const).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => {
              setAlgo(a);
              if (text) hashText(text, a);
            }}
            className={`rounded-xl border py-2 text-xs font-semibold ${
              algo === a
                ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      <FileDropzone
        accept="*/*"
        label="Drop any file to compute its local checksum"
        onFilesSelected={hashFile}
      />

      <div>
        <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
          Or hash text directly
        </label>
        <textarea
          rows={3}
          value={text}
          onChange={(e) => hashText(e.target.value)}
          placeholder="Type or paste text to hash locally..."
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
        />
      </div>

      {hash && (
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>{algo} ({sourceLabel})</span>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(hash);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-700"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <code className="block break-all rounded-xl bg-white p-3 font-mono text-xs text-slate-900 border border-slate-200">
            {hash}
          </code>

          <input
            type="text"
            value={expected}
            onChange={(e) => setExpected(e.target.value)}
            placeholder="Optional: paste expected hash to verify match..."
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-mono text-xs"
          />

          {isMatch && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Checksum Verified — Exact Match!
            </div>
          )}
          {isMismatch && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
              <XCircle className="h-4 w-4" />
              Checksum Mismatch — File or text differs.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
