"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(20);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [nums, setNums] = useState(true);
  const [syms, setSyms] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    let charset = "";
    if (upper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) charset += "abcdefghijklmnopqrstuvwxyz";
    if (nums) charset += "0123456789";
    if (syms) charset += "!@#$%^&*()-_=+[]{}|;:,.<>?";
    if (!charset) charset = "abcdefghijklmnopqrstuvwxyz";

    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    let out = "";
    for (let i = 0; i < length; i++) {
      out += charset[arr[i] % charset.length];
    }
    setPassword(out);
    setCopied(false);
  }, [length, upper, lower, nums, syms]);

  useEffect(() => {
    generate();
  }, [generate]);

  const poolSize =
    (upper ? 26 : 0) + (lower ? 26 : 0) + (nums ? 10 : 0) + (syms ? 26 : 0);
  const entropy = Math.round(length * Math.log2(Math.max(poolSize, 26)));

  const handleCopy = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
        <code className="flex-1 break-all font-mono text-base sm:text-lg text-emerald-300">
          {password}
        </code>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={generate}
            className="rounded-xl bg-white/10 p-2.5 text-white hover:bg-white/20"
            title="Regenerate"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-slate-600">Estimated Entropy: {entropy} bits</span>
        <span className={entropy >= 80 ? "text-emerald-600" : entropy >= 50 ? "text-amber-600" : "text-rose-600"}>
          {entropy >= 80 ? "Ultra Strong" : entropy >= 50 ? "Strong" : "Moderate"}
        </span>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Length: {length} characters
          </label>
          <input
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-slate-700">
          {[
            { label: "Uppercase (A-Z)", val: upper, set: setUpper },
            { label: "Lowercase (a-z)", val: lower, set: setLower },
            { label: "Numbers (0-9)", val: nums, set: setNums },
            { label: "Symbols (!@#$)", val: syms, set: setSyms },
          ].map((opt) => (
            <label key={opt.label} className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={opt.val}
                onChange={(e) => opt.set(e.target.checked)}
                className="h-4 w-4 accent-emerald-600"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
