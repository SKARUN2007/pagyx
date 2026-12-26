import { ExternalLink, Shield } from "lucide-react";

/**
 * Contextual Affiliate / Partner Recommendation Strip:
 * Swap the href values with your real affiliate referral links
 * (e.g. Proton, 1Password, pCloud, DocuSign) to earn 20–35% recurring commissions.
 */
const PARTNERS = [
  {
    name: "Proton Pass & VPN",
    tag: "Privacy Partner",
    desc: "End-to-end encrypted passwords & browsing to match your zero-upload PDF workflow.",
    href: process.env.NEXT_PUBLIC_AFFILIATE_1_URL || "/support#setup-monetization",
  },
  {
    name: "Encrypted Cloud Backup",
    tag: "Storage Partner",
    desc: "Keep zero-knowledge encrypted backups of your tax returns and legal contracts.",
    href: process.env.NEXT_PUBLIC_AFFILIATE_2_URL || "/support#setup-monetization",
  },
];

export function AffiliateCard() {
  return (
    <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50/70 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-emerald-600" />
          <h2 className="text-sm font-bold text-slate-900">
            Recommended Privacy Tools
          </h2>
        </div>
        <span className="text-[11px] font-medium text-slate-400">
          Partner links · Supports free Pagyx
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {PARTNERS.map((p) => (
          <a
            key={p.name}
            href={p.href}
            target={p.href.startsWith("http") ? "_blank" : undefined}
            rel={p.href.startsWith("http") ? "noopener noreferrer sponsored" : undefined}
            className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:shadow-xs"
          >
            <div>
              <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                {p.tag}
              </span>
              <h3 className="mt-1.5 text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                {p.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                {p.desc}
              </p>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-indigo-600 mt-1" />
          </a>
        ))}
      </div>
    </section>
  );
}
