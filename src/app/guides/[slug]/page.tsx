import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GUIDES, getGuideBySlug } from "@/lib/guides";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.excerpt,
  };
}

async function GuideBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/guides"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Guides
      </Link>

      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
        {guide.title}
      </h1>
      <p className="mt-3 text-base text-slate-600 leading-relaxed">
        {guide.excerpt}
      </p>

      <div className="mt-8 space-y-8">
        {guide.sections.map((sec) => (
          <section key={sec.heading} className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">{sec.heading}</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {sec.body}
            </p>
          </section>
        ))}
      </div>

      {/* Direct Tool CTA */}
      <div className="mt-10 rounded-3xl border border-indigo-200 bg-indigo-50/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-950">
            Try it privately in your browser
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Zero uploads, zero sign-ups, 100% free forever.
          </p>
        </div>
        <Link
          href={`/tools/${guide.ctaToolSlug}`}
          className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-600 transition"
        >
          {guide.ctaLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <AdSlot />
    </article>
  );
}

export default function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-slate-500">
          Loading guide...
        </div>
      }
    >
      <GuideBody params={params} />
    </Suspense>
  );
}
