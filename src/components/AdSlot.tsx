import Link from "next/link";
import { Coffee, Megaphone } from "lucide-react";

interface AdSlotProps {
  slotLabel?: string;
}

/**
 * Monetization slot for 100% Free Forever Pagyx:
 * Drop your Google AdSense <ins className="adsbygoogle" ... /> or Carbon Ads
 * script here, or rent this placement directly to a privacy/SaaS sponsor.
 */
export function AdSlot({ slotLabel = "Sponsor / AdSense Placement" }: AdSlotProps) {
  return (
    <div className="my-8 rounded-2xl border border-dashed border-slate-300/90 bg-white/90 p-4 text-center shadow-2xs">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-3xl mx-auto">
        <div className="text-left">
          <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            {slotLabel}
          </span>
          <p className="mt-1 text-xs text-slate-500">
            Pagyx stays 100% free &amp; zero-upload thanks to lightweight sponsors &amp; community tips.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/support"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            <Megaphone className="h-3.5 w-3.5 text-indigo-600" />
            Sponsor this spot
          </Link>
          <Link
            href="/support"
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 transition"
          >
            <Coffee className="h-3.5 w-3.5 text-amber-600" />
            Tip
          </Link>
        </div>
      </div>
    </div>
  );
}
