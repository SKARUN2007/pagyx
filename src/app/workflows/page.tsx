import type { Metadata } from "next";
import { WorkflowChecklist } from "@/components/WorkflowChecklist";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Curated Offline Workflow Packs",
  description:
    "Step-by-step interactive offline checklists for Job Seekers, E-Commerce Sellers, Safe Financial Sharing, and Developers.",
};

export default function WorkflowsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Curated Workflow Packs
        </h1>
        <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
          Real-world step-by-step checklists combining Pagyx&apos;s best offline
          tools—check off each step as you go.
        </p>
      </div>

      <WorkflowChecklist />
      <AdSlot />
    </div>
  );
}
