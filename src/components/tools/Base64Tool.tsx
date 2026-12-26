"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";

export function Base64Tool({
  defaultMode = "encode",
}: {
  defaultMode?: "encode" | "decode" | "file";
} = {}) {
  const [mode, setMode] = useState<"encode" | "decode" | "file">(defaultMode);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleTextChange = (val: string, m = mode) => {
    setInput(val);
    setError(null);
    if (!val) {
      setOutput("");
      return;
    }
    try {
      if (m === "encode") {
        const bytes = new TextEncoder().encode(val);
        let bin = "";
        bytes.forEach((b) => (bin += String.fromCharCode(b)));
        setOutput(btoa(bin));
      } else if (m === "decode") {
        const bin = atob(val.trim());
        const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
        setOutput(new TextDecoder().decode(bytes));
      }
    } catch {
      setError("Invalid Base64 string.");
      setOutput("");
    }
  };

  const handleFile = (files: File[]) => {
    const f = files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      setOutput(typeof reader.result === "string" ? reader.result : "");
    };
    reader.readAsDataURL(f);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            { id: "encode", label: "Text → Base64" },
            { id: "decode", label: "Base64 → Text" },
            { id: "file", label: "File / Image → Base64" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              setOutput("");
              setError(null);
              if (m.id !== "file" && input) handleTextChange(input, m.id);
            }}
            className={`rounded-xl border py-2 text-xs font-semibold ${
              mode === m.id
                ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === "file" ? (
        <FileDropzone
          accept="*/*"
          label="Drop any image or file to convert to a Base64 Data URI"
          onFilesSelected={handleFile}
        />
      ) : (
        <textarea
          rows={5}
          value={input}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder={
            mode === "encode"
              ? "Paste plain text to encode..."
              : "Paste Base64 string to decode..."
          }
          className="w-full rounded-2xl border border-slate-300 bg-white p-4 font-mono text-xs sm:text-sm"
        />
      )}

      {error && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">
          {error}
        </p>
      )}

      {output && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">Output</span>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(output);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied!" : "Copy Output"}
            </button>
          </div>
          <textarea
            readOnly
            rows={6}
            value={output}
            className="w-full rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-emerald-300"
          />
        </div>
      )}
    </div>
  );
}
