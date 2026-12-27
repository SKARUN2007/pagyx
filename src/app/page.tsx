import Link from "next/link";
import {
  ShieldCheck,
  Coffee,
  CheckCircle2,
  Check,
  X,
  FileCheck2,
  Landmark,
  Briefcase,
  HeartPulse,
  Receipt,
} from "lucide-react";
import { ToolGrid } from "@/components/ToolGrid";
import { AdSlot } from "@/components/AdSlot";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroSmartDrop } from "@/components/HeroSmartDrop";
import { BentoShowcase } from "@/components/BentoShowcase";
import { FeaturedSpotlight } from "@/components/FeaturedSpotlight";
import { PrivacyManifesto } from "@/components/PrivacyManifesto";
import { ToolMarquee } from "@/components/ToolMarquee";
import { ALL_TOOL_ROUTES } from "@/lib/presets";

const USE_CASES = [
  { icon: Landmark, label: "Bank Statements" },
  { icon: Receipt, label: "Tax Returns" },
  { icon: Briefcase, label: "Legal Contracts" },
  { icon: HeartPulse, label: "Medical Records" },
  { icon: FileCheck2, label: "Resumes & Offers" },
];

const COMPARISON_ROWS = [
  {
    feature: "Your files leave your device",
    pagyx: "Never (0 bytes uploaded)",
    cloud: "Uploaded to remote servers",
  },
  {
    feature: "Works offline (flights / secure networks)",
    pagyx: "Yes, 100% offline PWA",
    cloud: "No, requires internet",
  },
  {
    feature: "Upload / download wait time",
    pagyx: "Instant local speed",
    cloud: "Slow on large PDFs",
  },
  {
    feature: "True permanent PDF redaction",
    pagyx: "Flattened pixels, unrecoverable",
    cloud: "Often paywalled or cloud-only",
  },
  {
    feature: "AES-256 encryption without sharing password",
    pagyx: "Password stays in browser",
    cloud: "Password sent to server",
  },
  {
    feature: "Pricing",
    pagyx: "100% Free Forever (No paywalls)",
    cloud: "$7–$20/mo recurring paywalls",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Bright Editorial Light Studio Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#fafaff] to-slate-50 text-slate-950">
        <div className="bg-light-grid pointer-events-none absolute inset-0" />
        {/* Soft pastel studio light wash */}
        <div
          className="animate-aurora pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(165,180,252,0.55), rgba(199,210,254,0.2) 60%, transparent 75%)",
          }}
        />
        <div
          className="animate-aurora-reverse pointer-events-none absolute -top-20 right-1/4 h-[380px] w-[380px] rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(167,243,208,0.55), rgba(165,243,252,0.2) 60%, transparent 75%)",
          }}
        />

        <div className="relative mx-auto max-w-5xl px-4 pt-14 pb-16 sm:pt-20 sm:pb-20 sm:px-6 text-center">
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-6xl lg:text-[66px] leading-[1.05]">
            Every file tool you need,
            <span className="mt-1 block">
              built{" "}
              <span className="font-editorial italic font-normal text-indigo-600 text-[1.12em] tracking-normal">
                right inside
              </span>{" "}
              your browser.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-base sm:text-lg text-slate-600 leading-relaxed">
            {ALL_TOOL_ROUTES.length.toLocaleString()}+ fast, private tools for PDFs, images, QR
            codes, finance, health, calculators, and code—zero uploads, zero
            sign-ups, free forever.
          </p>

          {/* Elevated White Floating Workbench + Bespoke Icon Dock */}
          <HeroSmartDrop />

          {/* Minimal Hairline-Divided Trust Metrics */}
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90 border-t border-slate-200/80 pt-8">
            {[
              { value: `${ALL_TOOL_ROUTES.length.toLocaleString()}+`, label: "Offline Tools" },
              { value: "0 Bytes", label: "Uploaded to Cloud" },
              { value: "AES-256", label: "Local Encryption" },
              { value: "100% Free", label: "No Paywalls Ever" },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-2 sm:py-0">
                <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infinite Interactive Tool & Use-Case Marquee Ribbon */}
      <ToolMarquee />

      {/* Signature 3-Card Flagship Spotlight */}
      <FeaturedSpotlight />

      {/* Unified 160-Tool Directory with Bespoke Icons */}
      <ToolGrid />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AdSlot slotLabel="Homepage Sponsor / AdSense Banner" />
      </div>

      {/* Meaningful Privacy Manifesto Storytelling */}
      <PrivacyManifesto />

      {/* Bento Privacy Architecture & Interactive Redaction Demo */}
      <BentoShowcase />

      {/* Pagyx vs Cloud PDF Sites Comparison */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              Pagyx vs. Traditional Cloud PDF Sites
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Stop uploading sensitive documents to unknown servers just to
              merge two pages or sign a contract.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 pr-4 font-semibold">Feature</th>
                  <th className="py-3.5 px-4 font-bold text-indigo-700 bg-indigo-50/60 rounded-tl-xl">
                    Pagyx (On-Device)
                  </th>
                  <th className="py-3.5 pl-4 font-semibold">Cloud PDF Sites</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3.5 pr-4 font-medium text-slate-800">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-emerald-800 bg-indigo-50/40">
                      <span className="inline-flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                        {row.pagyx}
                      </span>
                    </td>
                    <td className="py-3.5 pl-4 text-slate-500">
                      <span className="inline-flex items-center gap-2">
                        <X className="h-4 w-4 shrink-0 text-rose-400" />
                        {row.cloud}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion />
      </section>

      {/* Final 100% Free Forever CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-4 pb-8 sm:px-6">
        <div className="relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-[2rem] bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 p-8 sm:p-11 text-white shadow-xl">
          <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Coffee className="h-3.5 w-3.5" />
              100% Free Forever
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Love Pagyx? Support it or sponsor a placement
            </h3>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                All {ALL_TOOL_ROUTES.length.toLocaleString()}+ tools free with no limits
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Optional Buy Me a Coffee tips
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Self-hosted intranet license for teams
              </span>
            </div>
          </div>
          <Link
            href="/support"
            className="relative shrink-0 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-emerald-300"
          >
            Support or Sponsor →
          </Link>
        </div>
      </section>
    </div>
  );
}
