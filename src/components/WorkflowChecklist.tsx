"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckSquare, Square } from "lucide-react";

const PACKS = [
  {
    id: "job",
    title: "Job Seeker Application Pack",
    desc: "Polish, shrink, combine, and sign your job application documents privately.",
    steps: [
      { id: "j1", label: "Build a clean ATS Resume PDF", href: "/templates" },
      { id: "j2", label: "Shrink Resume PDF under 500KB for job portals", href: "/tools/compress-resume-pdf" },
      { id: "j3", label: "Merge CV + Cover Letter + Certificates into 1 PDF", href: "/tools/merge-cv-and-cover-letter" },
      { id: "j4", label: "Sign your Job Offer Letter offline", href: "/tools/sign-offer-letter" },
    ],
  },
  {
    id: "ecom",
    title: "E-Commerce Seller Daily Pack",
    desc: "Everything Amazon, Shopify, Etsy, Flipkart & Meesho sellers run every morning.",
    steps: [
      { id: "e1", label: "Crop A4 orders into 4×6 thermal shipping labels", href: "/tools/crop-shipping-label-4x6" },
      { id: "e2", label: "Resize product photos to 2000×2000", href: "/tools/resize-image-2000x2000" },
      { id: "e3", label: "Compress product images for faster store load", href: "/tools/compress-image" },
      { id: "e4", label: "Calculate product profit margin & GST", href: "/tools/ecommerce-margin-calculator" },
    ],
  },
  {
    id: "finance",
    title: "Safe Financial & Rental Sharing Pack",
    desc: "Share bank statements and tax returns with landlords or banks without over-exposing data.",
    steps: [
      { id: "f1", label: "Inspect hidden PDF metadata first", href: "/privacy-check" },
      { id: "f2", label: "Permanently redact SSN & account numbers", href: "/tools/redact-bank-statement-pdf" },
      { id: "f3", label: "Stamp 'CONFIDENTIAL' across every page", href: "/tools/watermark-confidential-pdf" },
      { id: "f4", label: "Encrypt with a strong AES-256 password", href: "/tools/encrypt-pdf-aes-256" },
    ],
  },
  {
    id: "dev",
    title: "Zero-Leak Developer Pack",
    desc: "Debug tokens, JSON payloads, regexes, and checksums without touching cloud servers.",
    steps: [
      { id: "d1", label: "Decode production JWT payloads locally", href: "/tools/jwt-decoder" },
      { id: "d2", label: "Format & validate private API JSON", href: "/tools/json-formatter" },
      { id: "d3", label: "Verify download SHA-256 file checksums", href: "/tools/hash-generator" },
      { id: "d4", label: "Generate strong API keys & bulk UUIDs", href: "/tools/api-key-generator" },
    ],
  },
];

export function WorkflowChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {PACKS.map((pack) => {
        const done = pack.steps.filter((s) => checked[s.id]).length;
        return (
          <div
            key={pack.id}
            className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-slate-950">
                  {pack.title}
                </h2>
                <span className="font-mono text-xs font-bold text-emerald-700">
                  {done}/{pack.steps.length}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">{pack.desc}</p>

              <ul className="mt-5 space-y-2.5">
                {pack.steps.map((step) => {
                  const isDone = Boolean(checked[step.id]);
                  return (
                    <li
                      key={step.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => toggle(step.id)}
                        className="flex items-center gap-2.5 text-left text-xs sm:text-sm font-medium text-slate-800"
                      >
                        {isDone ? (
                          <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <Square className="h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <span className={isDone ? "line-through text-slate-400" : ""}>
                          {step.label}
                        </span>
                      </button>
                      <Link
                        href={step.href}
                        className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-indigo-600 ring-1 ring-slate-200 hover:bg-indigo-50"
                      >
                        Open <ArrowRight className="inline h-3 w-3" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
