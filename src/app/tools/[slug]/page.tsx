import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ALL_TOOL_ROUTES, getAnyToolBySlug } from "@/lib/presets";
import { ToolLayout } from "@/components/ToolLayout";
import { ToolRenderer } from "@/components/tools/ToolRenderer";

export function generateStaticParams() {
  return ALL_TOOL_ROUTES.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getAnyToolBySlug(slug);
  if (!tool) return {};
  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
    },
  };
}

async function ToolContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getAnyToolBySlug(slug);
  if (!tool) notFound();

  return (
    <ToolLayout tool={tool}>
      <ToolRenderer
        slug={tool.slug}
        baseSlug={tool.baseSlug}
        presetConfig={tool.presetConfig}
      />
    </ToolLayout>
  );
}

export default function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-slate-500">
          Loading tool...
        </div>
      }
    >
      <ToolContent params={params} />
    </Suspense>
  );
}
