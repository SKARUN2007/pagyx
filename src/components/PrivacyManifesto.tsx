import { ShieldCheck, FileLock2, HeartHandshake } from "lucide-react";

const STORIES = [
  {
    num: "01",
    icon: FileLock2,
    title: "Your tax return shouldn't sit on a stranger's server",
    body: "Every day, millions of people upload passports, bank statements, and medical records to random cloud websites just to merge two pages. Pagyx exists so you never have to make that trade-off.",
    tint: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Privacy you can actually verify yourself",
    body: "We don't ask you to trust a vague privacy policy. Turn off your Wi-Fi or open your browser's Network tab—every single byte of processing happens strictly inside your own device.",
    tint: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  },
  {
    num: "03",
    icon: HeartHandshake,
    title: "Free forever, without annoying traps",
    body: "No forced sign-ups, no '2 files per hour' limits, and no ugly watermarks stamped on your resume right before a deadline. Fast, respectful utilities for everyone.",
    tint: "bg-amber-50 text-amber-700 border-amber-200/80",
  },
];

export function PrivacyManifesto() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="bg-dot-subtle relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white p-8 sm:p-12 shadow-sm">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.35), rgba(16,185,129,0.22), transparent 70%)",
          }}
        />

        <div className="relative max-w-2xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-[1.12]">
            Everyday digital tools should respect your{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent">
              private life.
            </span>
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Whether you&apos;re signing a lease, shrinking a visa PDF, decoding a
            production JWT, or cleaning GPS tags off a family photo—your device
            is already powerful enough to do it instantly, with zero cloud
            middlemen.
          </p>
        </div>

        <div className="relative mt-10 grid gap-6 md:grid-cols-3">
          {STORIES.map(({ num, icon: Icon, title, body, tint }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-900/[0.05]"
            >
              <div className="mb-4 flex items-center justify-between">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${tint}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-300 group-hover:text-indigo-500 transition">
                  {num}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
