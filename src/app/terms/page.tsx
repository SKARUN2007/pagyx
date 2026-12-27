import type { Metadata } from "next";
import { ALL_TOOL_ROUTES } from "@/lib/presets";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for Pagyx free offline browser utilities.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950">
            1. Free Personal &amp; Commercial Use
          </h2>
          <p>
            Pagyx provides {ALL_TOOL_ROUTES.length.toLocaleString()}+ browser-based tools free of charge for both
            personal and commercial workflows. No registration is required.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950">
            2. Local Responsibility &amp; Backups
          </h2>
          <p>
            Because all processing takes place locally on your device, you
            retain full ownership and responsibility for your files. Always keep
            a backup of original documents before applying irreversible actions
            such as redaction, compression, or cropping.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950">
            3. Disclaimer of Warranty
          </h2>
          <p>
            Pagyx is provided &ldquo;as is&rdquo; without warranties of any
            kind. While we strive for high accuracy across PDF, image, finance,
            health, and developer utilities, financial and health outputs are
            for informational estimates only and do not constitute legal,
            medical, or financial advice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950">
            4. Lawful Use
          </h2>
          <p>
            You agree to use tools such as Unlock PDF only on documents you own
            or are legally authorized to access.
          </p>
        </section>
      </div>
    </div>
  );
}
