import Link from "next/link";
import { ShieldCheck, ChevronRight } from "lucide-react";
import { TOOLS, ToolMeta } from "@/lib/tools";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import { BespokeToolIcon } from "@/components/ToolIcons";
import { RecentToolTracker } from "@/components/RecentToolTracker";

export function ToolIcon({
  name,
  className = "h-12 w-12",
}: {
  name: ToolMeta["icon"];
  className?: string;
}) {
  return <BespokeToolIcon name={name} className={className} />;
}

export function ToolLayout({
  tool,
  children,
}: {
  tool: ToolMeta;
  children: React.ReactNode;
}) {
  const related = TOOLS.filter((t) => t.slug !== tool.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-indigo-700">
          All Tools
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-900">{tool.name}</span>
      </nav>

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <ToolIcon name={tool.icon} className="h-14 w-14 shrink-0 drop-shadow-sm" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {tool.name}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-slate-600 max-w-2xl">
              {tool.longDesc}
            </p>
          </div>
        </div>
        <RecentToolTracker slug={tool.slug} />
      </div>

      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 shadow-sm">
        {children}
      </div>

      <AdSlot />

      <AffiliateCard />

      {tool.faqs.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {tool.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-sm font-semibold text-slate-900">{faq.q}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          More Private PDF Tools
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((rel) => (
            <Link
              key={rel.slug}
              href={`/tools/${rel.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:shadow-sm"
            >
              <ToolIcon name={rel.icon} className="mb-3 h-10 w-10 drop-shadow-xs transition-transform group-hover:scale-105" />
              <h3 className="text-sm font-semibold text-slate-900 group-hover:text-indigo-700 transition">
                {rel.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                {rel.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
