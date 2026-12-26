"use client";

import { useState } from "react";

type Mode = "percent" | "discount" | "tax" | "margin";

export function PercentageCalculatorTool({
  defaultMode = "percent",
}: {
  defaultMode?: Mode;
} = {}) {
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [a, setA] = useState("1000");
  const [b, setB] = useState("18");

  const numA = parseFloat(a) || 0;
  const numB = parseFloat(b) || 0;

  let primaryLabel = "Result";
  let primaryVal = "";
  let secondaryLabel = "";
  let secondaryVal = "";

  if (mode === "percent") {
    const res = (numA * numB) / 100;
    primaryLabel = `${numB}% of ${numA}`;
    primaryVal = res.toLocaleString(undefined, { maximumFractionDigits: 2 });
    secondaryLabel = `Total (+${numB}%)`;
    secondaryVal = (numA + res).toLocaleString(undefined, { maximumFractionDigits: 2 });
  } else if (mode === "discount") {
    const saved = (numA * numB) / 100;
    primaryLabel = "Final Price After Discount";
    primaryVal = (numA - saved).toLocaleString(undefined, { maximumFractionDigits: 2 });
    secondaryLabel = "You Save";
    secondaryVal = saved.toLocaleString(undefined, { maximumFractionDigits: 2 });
  } else if (mode === "tax") {
    const taxAmt = (numA * numB) / 100;
    primaryLabel = `Total Including ${numB}% Tax / GST`;
    primaryVal = (numA + taxAmt).toLocaleString(undefined, { maximumFractionDigits: 2 });
    secondaryLabel = "Tax Amount";
    secondaryVal = taxAmt.toLocaleString(undefined, { maximumFractionDigits: 2 });
  } else {
    // Margin: A = Revenue/Sell Price, B = Cost
    const profit = numA - numB;
    const margin = numA > 0 ? (profit / numA) * 100 : 0;
    primaryLabel = "Profit Margin";
    primaryVal = `${margin.toFixed(2)}%`;
    secondaryLabel = "Net Profit";
    secondaryVal = profit.toLocaleString(undefined, { maximumFractionDigits: 2 });
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(
          [
            { id: "percent", label: "Percentage" },
            { id: "discount", label: "Discount" },
            { id: "tax", label: "GST / VAT Tax" },
            { id: "margin", label: "Profit Margin" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
              mode === m.id
                ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            {mode === "margin" ? "Selling Price / Revenue" : "Base Amount"}
          </label>
          <input
            type="number"
            value={a}
            onChange={(e) => setA(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            {mode === "margin" ? "Cost Price" : "Percentage (%)"}
          </label>
          <input
            type="number"
            value={b}
            onChange={(e) => setB(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="text-xs font-semibold uppercase text-emerald-700">{primaryLabel}</p>
          <p className="mt-1 text-3xl font-extrabold text-emerald-950">{primaryVal}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">{secondaryLabel}</p>
          <p className="mt-1 text-3xl font-extrabold text-slate-900">{secondaryVal}</p>
        </div>
      </div>
    </div>
  );
}
