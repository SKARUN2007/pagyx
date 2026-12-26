"use client";

import { useState } from "react";

export function LoanEmiCalculatorTool({
  defaultPrincipal = 25000,
  defaultRate = 8.5,
  defaultYears = 5,
}: {
  defaultPrincipal?: number;
  defaultRate?: number;
  defaultYears?: number;
} = {}) {
  const [principal, setPrincipal] = useState(String(defaultPrincipal));
  const [rate, setRate] = useState(String(defaultRate));
  const [years, setYears] = useState(String(defaultYears));

  const P = parseFloat(principal) || 0;
  const annualR = parseFloat(rate) || 0;
  const n = Math.max(1, Math.round((parseFloat(years) || 1) * 12));
  const r = annualR / 12 / 100;

  const emi =
    r === 0
      ? P / n
      : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPay = emi * n;
  const totalInterest = Math.max(0, totalPay - P);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Loan Amount
          </label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Annual Interest (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Tenure (Years)
          </label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5">
          <p className="text-xs font-semibold uppercase text-indigo-700">Monthly EMI</p>
          <p className="mt-1 text-2xl font-extrabold text-indigo-950">
            {emi.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Interest</p>
          <p className="mt-1 text-2xl font-extrabold text-rose-700">
            {totalInterest.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Payment</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">
            {totalPay.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>
    </div>
  );
}
