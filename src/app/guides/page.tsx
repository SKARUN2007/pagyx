import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Privacy & How-To Guides",
  description:
    "Practical guides on redacting PDFs, stripping photo GPS metadata, compressing documents under 200KB, and staying private online.",
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Privacy &amp; Productivity Guides
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Clear, practical tutorials on keeping your documents, photos, and code
          private while getting everyday work done faster.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 mb-3">
                <BookOpen className="h-4 w-4" />
                <span>{guide.readTime}</span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-950 group-hover:text-indigo-700 transition leading-snug">
                {guide.title}
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {guide.excerpt}
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600">
              Read guide
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
