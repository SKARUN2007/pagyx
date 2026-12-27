"use client";

import { useState } from "react";

export function RegexTesterTool() {
  const [pattern, setPattern] = useState("\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,}\\b");
  const [flags, setFlags] = useState("g");
  const [sample, setSample] = useState("Contact hello@pagyx.site or support@pagyx.site for details.");

  let matches: string[] = [];
  let error: string | null = null;

  if (pattern) {
    try {
      const re = new RegExp(pattern, flags);
      const found = sample.match(re);
      matches = found ? Array.from(found) : [];
    } catch (e) {
      error = e instanceof Error ? e.message : "Invalid regex";
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-12">
        <div className="sm:col-span-9">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Regular Expression
          </label>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Flags
          </label>
          <input
            type="text"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="gi"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
          Test String
        </label>
        <textarea
          rows={5}
          value={sample}
          onChange={(e) => setSample(e.target.value)}
          className="w-full rounded-2xl border border-slate-300 bg-white p-4 font-mono text-xs sm:text-sm"
        />
      </div>

      {error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">
          {error}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
          <p className="text-xs font-bold text-slate-700">
            {matches.length} {matches.length === 1 ? "match" : "matches"} found
          </p>
          <div className="flex flex-wrap gap-2">
            {matches.map((m, i) => (
              <span
                key={`${m}-${i}`}
                className="rounded-lg bg-emerald-100 px-2.5 py-1 font-mono text-xs font-bold text-emerald-900"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
