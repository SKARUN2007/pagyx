"use client";

import { useState } from "react";

type FinMode = "compound" | "sip" | "roi" | "salary";

export function FinanceSuiteTool({
  defaultMode = "compound",
}: {
  defaultMode?: FinMode;
} = {}) {
  const [mode, setMode] = useState<FinMode>(defaultMode);
  const [amount, setAmount] = useState(defaultMode === "sip" ? "500" : defaultMode === "salary" ? "60000" : "10000");
  const [rate, setRate] = useState(defaultMode === "roi" ? "15000" : "10");
  const [years, setYears] = useState("10");

  const a = parseFloat(amount) || 0;
  const r = parseFloat(rate) || 0;
  const y = Math.max(1, parseFloat(years) || 1);

  let card1 = { label: "", val: "" };
  let card2 = { label: "", val: "" };
  let card3 = { label: "", val: "" };

  if (mode === "compound") {
    const finalVal = a * Math.pow(1 + r / 100, y);
    const interest = finalVal - a;
    card1 = { label: "Future Value", val: finalVal.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
    card2 = { label: "Total Interest Earned", val: interest.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
    card3 = { label: "Initial Principal", val: a.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
  } else if (mode === "sip") {
    const i = r / 12 / 100;
    const n = y * 12;
    const invested = a * n;
    const fv = i === 0 ? invested : a * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    card1 = { label: "Maturity Value", val: fv.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
    card2 = { label: "Wealth Gained", val: (fv - invested).toLocaleString(undefined, { maximumFractionDigits: 2 }) };
    card3 = { label: "Total Invested", val: invested.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
  } else if (mode === "roi") {
    const gain = r - a;
    const roi = a > 0 ? (gain / a) * 100 : 0;
    const cagr = a > 0 && r > 0 ? (Math.pow(r / a, 1 / y) - 1) * 100 : 0;
    card1 = { label: "Total ROI", val: `${roi.toFixed(2)}%` };
    card2 = { label: "Annualized CAGR", val: `${cagr.toFixed(2)}%` };
    card3 = { label: "Net Gain / Loss", val: gain.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
  } else {
    const monthly = a / 12;
    const weekly = a / 52;
    const hourly = a / (52 * 40);
    card1 = { label: "Monthly Salary", val: monthly.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
    card2 = { label: "Weekly Pay", val: weekly.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
    card3 = { label: "Hourly Rate (40h/wk)", val: hourly.toLocaleString(undefined, { maximumFractionDigits: 2 }) };
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(
          [
            { id: "compound", label: "Compound Interest" },
            { id: "sip", label: "Monthly SIP" },
            { id: "roi", label: "ROI & CAGR" },
            { id: "salary", label: "Salary Breakdown" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-xl border py-2.5 text-xs font-semibold ${
              mode === m.id
                ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            {mode === "sip"
              ? "Monthly Investment"
              : mode === "salary"
              ? "Annual Salary"
              : mode === "roi"
              ? "Initial Investment"
              : "Principal Amount"}
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
          />
        </div>
        {mode !== "salary" && (
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
              {mode === "roi" ? "Final Value" : "Annual Return (%)"}
            </label>
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
            />
          </div>
        )}
        {mode !== "salary" && (
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
              Duration (Years)
            </label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
            />
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="text-xs font-semibold uppercase text-emerald-700">{card1.label}</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-950">{card1.val}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">{card2.label}</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{card2.val}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">{card3.label}</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{card3.val}</p>
        </div>
      </div>
    </div>
  );
}
