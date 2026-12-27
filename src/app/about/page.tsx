import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Pagyx & Contact",
  description:
    "Learn why Pagyx was built, how our 100% offline browser engine works, and how to contact our team.",
};

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_SPONSOR_EMAIL || "arun.amuthan2007@gmail.com";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 space-y-10">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          About Pagyx
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          Pagyx was created with a simple belief:{" "}
          <strong className="text-slate-900">
            you shouldn&apos;t have to upload sensitive documents to a remote
            server just to merge a PDF, redact a bank statement, or strip GPS
            data from a photo.
          </strong>
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-7 space-y-4">
        <div className="flex items-center gap-2.5 text-slate-950 font-bold text-lg">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          How Pagyx Works Offline
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          Modern browsers are powerful enough to handle PDF rendering, AES-256
          encryption, image compression, QR generation, and developer utilities
          natively on your own CPU. By running everything locally in browser
          RAM, Pagyx delivers instant speed, zero server storage, and complete
          privacy—100% free forever.
        </p>
        <div className="flex flex-wrap gap-4 pt-2 text-sm font-semibold">
          <Link
            href="/privacy-check"
            className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-700"
          >
            Try the File Privacy Inspector <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-slate-700 hover:text-indigo-600"
          >
            Read our Privacy Guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-slate-950">
          <Mail className="h-5 w-5 text-indigo-600" />
          Contact &amp; Inquiries
        </div>
        <p className="text-sm text-slate-600">
          Have a tool request, bug report, sponsorship inquiry, or enterprise
          self-hosting question? Email us anytime at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-bold text-indigo-600 underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
