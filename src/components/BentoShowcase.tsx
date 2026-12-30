"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Laptop,
  Smartphone,
  Plane,
} from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { BespokeToolIcon } from "@/components/ToolIcons";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function BentoShowcase() {
  const [redacted, setRedacted] = useState(true);
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [showManualHint, setShowManualHint] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(display-mode: standalone)").matches
    ) {
      setInstalled(true);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setShowManualHint(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
      }
      setInstallPrompt(null);
    } else {
      setShowManualHint((v) => !v);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Built like a native desktop vault.{" "}
          <span className="font-editorial italic font-normal text-indigo-600 text-[1.12em]">
            Runs in your browser.
          </span>
        </h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Card 1: Clean Light Browser DevTools Network Proof (7 cols) */}
        <SpotlightCard
          spotlightColor="rgba(99, 102, 241, 0.1)"
          className="lg:col-span-7 rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-indigo-50/35 to-emerald-50/35 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/[0.06]"
        >
          <div className="p-7 sm:p-8 flex flex-col justify-between h-full">
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-slate-950">
                Your documents never cross the internet
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-lg">
                Open your browser&apos;s Network tab while processing any file in
                Pagyx—every merge, crop, and encryption happens strictly in local
                memory.
              </p>
            </div>

            {/* Crisp Light macOS Browser Inspector Mockup */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/90 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </div>
                <span className="font-mono text-[11px] font-semibold text-slate-400">
                  Browser Network Monitor
                </span>
                <span className="font-mono text-[11px] font-bold text-emerald-600">
                  0 B sent
                </span>
              </div>

              <div className="divide-y divide-slate-100 font-mono text-xs">
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-slate-500">File Upload Requests</span>
                  <span className="font-bold text-emerald-700 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    0 requests
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-slate-500">Processing Location</span>
                  <span className="font-bold text-indigo-700">
                    Local Browser RAM
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-slate-500">Cloud Storage Retention</span>
                  <span className="font-bold text-slate-900">
                    None (Instant Local Save)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Card 2: Interactive Paper Redaction Studio (5 cols) */}
        <SpotlightCard
          spotlightColor="rgba(244, 63, 94, 0.1)"
          className="lg:col-span-5 rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-rose-300 hover:shadow-xl hover:shadow-rose-950/[0.05]"
        >
          <div className="p-7 sm:p-8 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-extrabold tracking-tight text-slate-950">
                  True pixel redaction
                </h3>
                <button
                  type="button"
                  onClick={() => setRedacted((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition"
                >
                  {redacted ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      Reveal
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      Redact
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Flattens redacted pages into pixels so hidden numbers can never
                be highlighted or copied.
              </p>

              {/* Paper statement mockup */}
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-inner">
                <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Monthly Statement</span>
                  <span>Confidential</span>
                </div>
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>HOLDER</span>
                    <span className="font-semibold text-slate-900">A. PATEL</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500">
                    <span>TAX ID</span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-bold transition-all duration-300 ${
                        redacted
                          ? "bg-slate-950 text-slate-950 select-none"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      482-91-7304
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500">
                    <span>ACCOUNT</span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-bold transition-all duration-300 ${
                        redacted
                          ? "bg-slate-950 text-slate-950 select-none"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      021000021 · 994821
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/tools/redact-pdf"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700"
            >
              Open Redact PDF
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </SpotlightCard>

        {/* Card 3: AES-256 Local Vault (6 cols) */}
        <SpotlightCard
          spotlightColor="rgba(16, 185, 129, 0.1)"
          className="lg:col-span-6 rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/[0.05]"
        >
          <div className="p-7 flex flex-col justify-between h-full">
            <div className="flex items-start gap-4">
              <BespokeToolIcon
                name="Lock"
                className="h-13 w-13 shrink-0 drop-shadow-md"
              />
              <div>
                <h3 className="text-lg font-extrabold tracking-tight text-slate-950">
                  Real AES-256 Encryption
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Lock contracts and tax filings with AES-256 and granular
                  print/copy permissions—neither your file nor password ever
                  leaves your browser.
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="font-mono text-xs font-semibold text-slate-500">
                AES-256 · Print &amp; Copy Controls
              </span>
              <Link
                href="/tools/protect-pdf"
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-indigo-600"
              >
                Protect PDF
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </SpotlightCard>

        {/* Card 4: Works Offline Everywhere (6 cols) */}
        <SpotlightCard
          spotlightColor="rgba(99, 102, 241, 0.1)"
          className="lg:col-span-6 rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/[0.05]"
        >
          <div className="p-7 flex flex-col justify-between h-full">
            <div className="flex items-start gap-4">
              <BespokeToolIcon
                name="QrCode"
                className="h-13 w-13 shrink-0 drop-shadow-md"
              />
              <div>
                <h3 className="text-lg font-extrabold tracking-tight text-slate-950">
                  Installable Offline Web App
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Service-worker cached for instant offline access. Install
                  Pagyx to your desktop or phone and keep working on flights or
                  private networks.
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Laptop className="h-3.5 w-3.5 text-indigo-600" />
                    Desktop
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-indigo-600" />
                    Mobile
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Plane className="h-3.5 w-3.5 text-emerald-600" />
                    Airplane Mode
                  </span>
                </div>

                {installed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    App Installed
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-600"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Install App
                  </button>
                )}
              </div>

              {showManualHint && !installed && (
                <p className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed">
                  <strong>Chrome / Edge:</strong> Click the install icon on the right side of your address bar (or menu ⋮ → <em>Install Pagyx</em>).{" "}
                  <strong>Safari / iPhone:</strong> Tap <em>Share → Add to Home Screen</em>.
                </p>
              )}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
