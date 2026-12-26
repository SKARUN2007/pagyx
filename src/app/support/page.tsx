import type { Metadata } from "next";
import Link from "next/link";
import {
  Coffee,
  Megaphone,
  Building2,
  Check,
  ShieldCheck,
  Heart,
} from "lucide-react";

export const metadata: Metadata = {
  title: "100% Free Forever — Support, Sponsor & Self-Host",
  description:
    "All 15 Pagyx offline PDF tools are 100% free forever with zero uploads. Support the project, sponsor a placement, or license a self-hosted intranet build for your team.",
};

const TIP_URL =
  process.env.NEXT_PUBLIC_TIP_URL || "#setup-monetization";
const SPONSOR_EMAIL =
  process.env.NEXT_PUBLIC_SPONSOR_EMAIL || "sponsor@pagyx.app";
const ENTERPRISE_URL =
  process.env.NEXT_PUBLIC_ENTERPRISE_URL || `mailto:${SPONSOR_EMAIL}?subject=Pagyx%20Self-Hosted%20Team%20License`;

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Pagyx is 100% Free Forever
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Every single one of our 15 private PDF tools runs locally in your
          browser for free. Here&apos;s how you can support the project—or
          partner with us.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {/* 1. Tip Jar / Buy Me a Coffee */}
        <div className="flex flex-col justify-between rounded-3xl border border-amber-200 bg-gradient-to-b from-amber-50/60 to-white p-7">
          <div>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Coffee className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Buy Me a Coffee
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Saved you time on a bank statement or contract? Leave an optional
              tip!
            </p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-slate-950">$5</span>
              <span className="text-xs text-slate-500">or any amount</span>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {[
                "Helps keep all 15 tools 100% free",
                "Funds new offline PDF tools",
                "Zero subscriptions — one-time tip",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={TIP_URL}
            target={TIP_URL.startsWith("http") ? "_blank" : undefined}
            rel={TIP_URL.startsWith("http") ? "noopener noreferrer" : undefined}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition"
          >
            <Heart className="h-4 w-4" />
            Support Pagyx
          </a>
        </div>

        {/* 2. Direct Sponsorship */}
        <div className="flex flex-col justify-between rounded-3xl border-2 border-indigo-600 bg-white p-7 shadow-md">
          <div>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
              <Megaphone className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Sponsor Pagyx
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Reach privacy-conscious professionals, freelancers, and legal/finance
              users.
            </p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-slate-950">
                Custom
              </span>
              <span className="text-xs text-slate-500">/ monthly slot</span>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {[
                "1 exclusive, clean sponsor placement",
                "Shown across homepage & all 15 tools",
                "Zero invasive trackers or popups",
                "Ideal for VPN, password, & SaaS brands",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 text-indigo-600 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={`mailto:${SPONSOR_EMAIL}?subject=Sponsoring%20Pagyx`}
            className="mt-8 block w-full rounded-xl bg-indigo-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-700 transition"
          >
            Book Sponsor Spot
          </a>
        </div>

        {/* 3. B2B Self-Hosted Intranet License */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7">
          <div>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-emerald-400">
              <Building2 className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Team Self-Host
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              For law firms, clinics, and companies that need an internal
              white-label PDF vault.
            </p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-slate-950">
                $299
              </span>
              <span className="text-xs text-slate-500">one-time license</span>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {[
                "Deploy on your own private intranet",
                "Custom company logo & domain",
                "Zero ads, zero external requests",
                "Unlimited seats inside your org",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={ENTERPRISE_URL}
            className="mt-8 block w-full rounded-xl bg-slate-950 py-2.5 text-center text-sm font-semibold text-white hover:bg-slate-800 transition"
          >
            Request Team License
          </a>
        </div>
      </div>

      {/* Back to free tools */}
      <div className="mt-10 text-center">
        <Link
          href="/#tools"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          ← Back to all 15 free offline PDF tools
        </Link>
      </div>

      {/* Owner Setup Guide */}
      <div
        id="setup-monetization"
        className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-xs text-slate-600 space-y-1.5"
      >
        <p className="font-semibold text-slate-900">
          Owner Setup: Connect Your Free-Site Revenue Streams
        </p>
        <p>
          Set{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">
            NEXT_PUBLIC_TIP_URL
          </code>{" "}
          (Buy Me a Coffee / Ko-fi / Stripe Tip),{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">
            NEXT_PUBLIC_SPONSOR_EMAIL
          </code>
          , and{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">
            NEXT_PUBLIC_ENTERPRISE_URL
          </code>{" "}
          in <code className="rounded bg-slate-100 px-1.5 py-0.5">.env.local</code> or Vercel
          Environment Variables. Drop your AdSense snippet in{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">
            src/components/AdSlot.tsx
          </code>
          .
        </p>
      </div>
    </div>
  );
}
