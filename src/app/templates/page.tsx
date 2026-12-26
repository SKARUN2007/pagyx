import type { Metadata } from "next";
import { TemplateBuilders } from "@/components/templates/TemplateBuilders";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "8 Free Offline PDF Templates — Invoice, Resume, NDA, Certificate & More",
  description:
    "Create Freelance Invoices with custom logo, Quotations, ATS Resumes, Cover Letters, Receipts, Rent Receipts, Mutual NDAs, and Certificates 100% locally.",
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Free Offline Document Templates
        </h1>
        <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
          Fill in your details and export crisp, ready-to-send PDFs directly
          inside your browser—zero sign-ups, zero watermarks, zero uploads.
        </p>
      </div>

      <TemplateBuilders />
      <AdSlot />
    </div>
  );
}
