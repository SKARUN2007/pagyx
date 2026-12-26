import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BespokeToolIcon } from "@/components/ToolIcons";
import { SpotlightCard } from "@/components/SpotlightCard";

const SPOTLIGHTS = [
  {
    slug: "redact-pdf",
    icon: "EyeOff" as const,
    title: "Permanent Pixel Redaction",
    desc: "Black out SSNs, salaries, or bank numbers on any PDF. Pages are flattened into pixels so hidden text can never be copied.",
    gradient: "from-rose-500/[0.07] via-white to-white",
    borderHover: "hover:border-rose-300",
    spotlight: "rgba(244, 63, 94, 0.12)",
    ctaColor: "text-rose-600",
  },
  {
    slug: "compress-pdf-to-200kb",
    icon: "Minimize2" as const,
    title: "Target-KB PDF Compression",
    desc: "Need a resume, visa, or government form under 200KB or 500KB? Auto-tuned local compression shrinks PDFs without uploading.",
    gradient: "from-emerald-500/[0.08] via-white to-white",
    borderHover: "hover:border-emerald-300",
    spotlight: "rgba(16, 185, 129, 0.13)",
    ctaColor: "text-emerald-700",
  },
  {
    slug: "strip-exif",
    icon: "ImgExif" as const,
    title: "Erase Photo GPS & EXIF",
    desc: "Phone photos secretly embed your exact home GPS coordinates. Strip every hidden metadata tag locally before sharing.",
    gradient: "from-indigo-500/[0.08] via-white to-white",
    borderHover: "hover:border-indigo-300",
    spotlight: "rgba(99, 102, 241, 0.13)",
    ctaColor: "text-indigo-700",
  },
];

export function FeaturedSpotlight() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 sm:px-6">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
          Built for moments when privacy truly matters
        </h2>
        <a
          href="#tools"
          className="text-xs font-bold text-slate-500 hover:text-indigo-600 transition"
        >
          Browse all tools ↓
        </a>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {SPOTLIGHTS.map((item) => (
          <SpotlightCard
            key={item.slug}
            spotlightColor={item.spotlight}
            className={`group rounded-3xl border border-slate-200/90 bg-gradient-to-br ${item.gradient} shadow-xs transition-all duration-300 hover:-translate-y-1.5 ${item.borderHover} hover:shadow-xl hover:shadow-slate-900/[0.07]`}
          >
            <Link href={`/tools/${item.slug}`} className="flex h-full flex-col justify-between p-7">
              <div>
                <BespokeToolIcon
                  name={item.icon}
                  className="h-14 w-14 drop-shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2"
                />
                <h3 className="mt-5 text-lg font-extrabold text-slate-950 tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div
                className={`mt-6 inline-flex items-center gap-1.5 text-xs font-bold ${item.ctaColor}`}
              >
                Launch locally
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
