"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ALL_TOOL_ROUTES } from "@/lib/presets";

const HOME_FAQS = [
  {
    q: "How can I verify that Pagyx truly uploads 0 bytes of my files?",
    a: "Open your browser Developer Tools (F12 or Cmd+Opt+I), click the Network tab, and process any PDF in Pagyx. You will see zero file upload requests—or simply turn off your Wi-Fi after the page loads and keep working offline.",
  },
  {
    q: "How is Pagyx Redact different from drawing a black box in a normal editor?",
    a: "In many editors, a black rectangle is just an annotation layer that anyone can delete or copy text underneath. Pagyx permanently flattens every redacted page into pixels with the black boxes burned in, completely destroying the hidden text.",
  },
  {
    q: "Are there any file size limits or watermarks on the Free plan?",
    a: `Never. Every single one of the ${ALL_TOOL_ROUTES.length.toLocaleString()}+ tools is free with zero watermarks and zero artificial server file-size caps—your browser's memory is the only limit.`,
  },
  {
    q: "How is Pagyx 100% free with zero paywalls?",
    a: "Because every PDF tool runs inside your browser instead of expensive cloud servers, our hosting cost is near zero. Pagyx is sustained by lightweight privacy-friendly sponsors, optional Buy Me a Coffee tips, partner recommendations, and self-hosted intranet licenses for teams.",
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white overflow-hidden">
      {HOME_FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50/70 transition"
            >
              <span className="text-sm sm:text-base font-semibold text-slate-900">
                {item.q}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-indigo-600" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
