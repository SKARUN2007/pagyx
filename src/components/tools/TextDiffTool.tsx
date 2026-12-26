"use client";

import { useState } from "react";

export function TextDiffTool() {
  const [left, setLeft] = useState("Line 1: Welcome to Pagyx\nLine 2: 100% Offline\nLine 3: Old line");
  const [right, setRight] = useState("Line 1: Welcome to Pagyx\nLine 2: 100% Offline & Free\nLine 3: New line");

  const leftLines = left.split(/\r?\n/);
  const rightLines = right.split(/\r?\n/);
  const maxLen = Math.max(leftLines.length, rightLines.length);

  const rows = Array.from({ length: maxLen }, (_, i) => {
    const a = leftLines[i] ?? "";
    const b = rightLines[i] ?? "";
    return { num: i + 1, a, b, same: a === b };
  });

  const diffCount = rows.filter((r) => !r.same).length;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">Original Text</label>
          <textarea
            rows={7}
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-white p-3.5 font-mono text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">Modified Text</label>
          <textarea
            rows={7}
            value={right}
            onChange={(e) => setRight(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-white p-3.5 font-mono text-xs"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700">
          {diffCount === 0
            ? "Texts are identical!"
            : `${diffCount} differing ${diffCount === 1 ? "line" : "lines"} found`}
        </div>
        <div className="divide-y divide-slate-100 font-mono text-xs">
          {rows.map((r) => (
            <div
              key={r.num}
              className={`grid grid-cols-2 divide-x divide-slate-200 ${
                r.same ? "bg-white text-slate-600" : "bg-amber-50/40"
              }`}
            >
              <div className={`px-3 py-1.5 ${!r.same ? "bg-rose-50 text-rose-900" : ""}`}>
                <span className="mr-2 text-slate-400">{r.num}</span>
                {r.a}
              </div>
              <div className={`px-3 py-1.5 ${!r.same ? "bg-emerald-50 text-emerald-900" : ""}`}>
                <span className="mr-2 text-slate-400">{r.num}</span>
                {r.b}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
