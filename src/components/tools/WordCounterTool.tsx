"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

export function WordCounterTool() {
  const [text, setText] = useState("");

  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, "").length;
  const sentences = trimmed
    ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
    : 0;
  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
    : 0;
  const readMins = Math.max(1, Math.ceil(words / 225));
  const speakMins = Math.max(1, Math.ceil(words / 135));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Words", val: words.toLocaleString() },
          { label: "Characters", val: chars.toLocaleString() },
          { label: "No Spaces", val: charsNoSpaces.toLocaleString() },
          { label: "Sentences", val: sentences.toLocaleString() },
          { label: "Paragraphs", val: paragraphs.toLocaleString() },
          { label: "Read / Speak", val: words ? `${readMins}m / ${speakMins}m` : "0m" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-center"
          >
            <p className="text-xl font-extrabold text-slate-950">{stat.val}</p>
            <p className="text-[11px] font-semibold text-slate-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <textarea
        rows={10}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your essay, resume, or article here..."
        className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
      />

      {text && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setText("")}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-rose-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear text
          </button>
        </div>
      )}
    </div>
  );
}
