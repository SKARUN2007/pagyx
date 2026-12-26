"use client";

import { useState } from "react";

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

export function MathStatsTool({
  defaultMode = "stats",
}: {
  defaultMode?: "stats" | "ratio" | "prime";
} = {}) {
  const [mode, setMode] = useState<"stats" | "ratio" | "prime">(defaultMode);
  const [numsInput, setNumsInput] = useState("12, 18, 24, 24, 30, 42");
  const [w, setW] = useState("1920");
  const [h, setH] = useState("1080");
  const [checkNum, setCheckNum] = useState("97");

  const nums = numsInput
    .split(/[\s,]+/)
    .map(Number)
    .filter((n) => !Number.isNaN(n));
  const sum = nums.reduce((a, b) => a + b, 0);
  const mean = nums.length ? sum / nums.length : 0;
  const sorted = [...nums].sort((a, b) => a - b);
  const median =
    sorted.length === 0
      ? 0
      : sorted.length % 2 === 1
      ? sorted[Math.floor(sorted.length / 2)]
      : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;

  const wn = Math.max(1, Math.round(Number(w) || 1920));
  const hn = Math.max(1, Math.round(Number(h) || 1080));
  const g = gcd(wn, hn);

  const pNum = Math.max(0, Math.floor(Number(checkNum) || 0));
  const isPrime = (() => {
    if (pNum < 2) return false;
    for (let i = 2; i * i <= pNum; i++) {
      if (pNum % i === 0) return false;
    }
    return true;
  })();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            { id: "stats", label: "Mean / Median / Sum" },
            { id: "ratio", label: "Aspect Ratio" },
            { id: "prime", label: "Prime & Factors" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-xl border py-2.5 text-xs font-semibold ${
              mode === m.id
                ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === "stats" && (
        <div className="space-y-4">
          <textarea
            rows={3}
            value={numsInput}
            onChange={(e) => setNumsInput(e.target.value)}
            placeholder="Enter numbers separated by commas or spaces..."
            className="w-full rounded-2xl border border-slate-300 bg-white p-4 font-mono text-sm"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Count", val: nums.length },
              { label: "Sum", val: Number(sum.toFixed(4)) },
              { label: "Mean (Avg)", val: Number(mean.toFixed(4)) },
              { label: "Median", val: Number(median.toFixed(4)) },
            ].map((c) => (
              <div key={c.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
                <p className="text-xs font-semibold uppercase text-slate-500">{c.label}</p>
                <p className="mt-1 text-xl font-extrabold text-slate-950">{c.val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "ratio" && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="number" value={w} onChange={(e) => setW(e.target.value)} placeholder="Width" className="rounded-xl border border-slate-300 bg-white px-4 py-3 font-bold" />
            <input type="number" value={h} onChange={(e) => setH(e.target.value)} placeholder="Height" className="rounded-xl border border-slate-300 bg-white px-4 py-3 font-bold" />
          </div>
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-center">
            <p className="text-xs font-semibold uppercase text-indigo-700">Simplified Aspect Ratio</p>
            <p className="mt-1 text-3xl font-extrabold text-indigo-950">
              {wn / g} : {hn / g}
            </p>
          </div>
        </div>
      )}

      {mode === "prime" && (
        <div className="space-y-4">
          <input
            type="number"
            value={checkNum}
            onChange={(e) => setCheckNum(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg font-bold"
          />
          <div className={`rounded-2xl border p-5 text-center ${isPrime ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}>
            <p className="text-2xl font-extrabold text-slate-950">
              {pNum} is {isPrime ? "a Prime Number" : "NOT a Prime Number"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
