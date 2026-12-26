"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").padEnd(6, "0");
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export function ColorConverterTool() {
  const [hex, setHex] = useState("#4f46e5");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [r, g, b] = hexToRgb(hex);
  const [h, s, l] = rgbToHsl(r, g, b);

  const formats = [
    { key: "HEX", val: hex.toUpperCase() },
    { key: "RGB", val: `rgb(${r}, ${g}, ${b})` },
    { key: "HSL", val: `hsl(${h}, ${s}%, ${l}%)` },
  ];

  const copy = async (key: string, val: string) => {
    await navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="grid gap-6 sm:grid-cols-12 items-center">
      <div className="sm:col-span-5 flex flex-col items-center gap-4">
        <div
          style={{ backgroundColor: hex }}
          className="h-40 w-full rounded-3xl border border-slate-200 shadow-inner"
        />
        <div className="flex items-center gap-3 w-full">
          <input
            type="color"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            className="h-11 w-14 cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
          />
          <input
            type="text"
            value={hex}
            onChange={(e) => {
              if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value)) setHex(e.target.value);
            }}
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono text-sm uppercase"
          />
        </div>
      </div>

      <div className="sm:col-span-7 space-y-3">
        {formats.map((f) => (
          <div
            key={f.key}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5"
          >
            <div>
              <p className="text-[11px] font-bold uppercase text-slate-500">{f.key}</p>
              <code className="font-mono text-sm font-bold text-slate-900">{f.val}</code>
            </div>
            <button
              type="button"
              onClick={() => copy(f.key, f.val)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              {copiedKey === f.key ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedKey === f.key ? "Copied" : "Copy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
