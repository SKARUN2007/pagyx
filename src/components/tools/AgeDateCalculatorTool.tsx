"use client";

import { useState } from "react";

export function AgeDateCalculatorTool() {
  const [startDate, setStartDate] = useState("1998-06-15");
  const [endDate, setEndDate] = useState("2026-12-26");

  const d1 = new Date(startDate);
  const d2 = new Date(endDate);
  const valid = !Number.isNaN(d1.getTime()) && !Number.isNaN(d2.getTime());

  let years = 0;
  let months = 0;
  let days = 0;
  let totalDays = 0;

  if (valid) {
    const [a, b] = d1 <= d2 ? [d1, d2] : [d2, d1];
    totalDays = Math.floor((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
    years = b.getFullYear() - a.getFullYear();
    months = b.getMonth() - a.getMonth();
    days = b.getDate() - a.getDate();
    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(b.getFullYear(), b.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Birth Date / Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Target Date / End Date
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold"
          />
        </div>
      </div>

      {valid && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-center">
            <p className="text-xs font-semibold uppercase text-indigo-700">Exact Span</p>
            <p className="mt-1 text-2xl font-extrabold text-indigo-950">
              {years}y {months}m {days}d
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
            <p className="text-xs font-semibold uppercase text-slate-500">Total Days</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-950">
              {totalDays.toLocaleString()}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
            <p className="text-xs font-semibold uppercase text-slate-500">Total Weeks</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-950">
              {Math.floor(totalDays / 7).toLocaleString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
