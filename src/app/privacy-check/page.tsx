import type { Metadata } from "next";
import { PrivacyInspector } from "@/components/PrivacyInspector";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "File Privacy Inspector — Check Hidden PDF & Photo Metadata",
  description:
    "Drop any PDF or photo to inspect hidden author names, software producer tags, encryption status, and EXIF/GPS risk 100% locally in your browser.",
};

export default function PrivacyCheckPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          File Privacy Inspector
        </h1>
        <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
          Check what hidden metadata your PDFs and photos are carrying before
          you email or share them—inspected 100% locally in your browser.
        </p>
      </div>

      <PrivacyInspector />
      <AdSlot />
    </div>
  );
}
