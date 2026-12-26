"use client";

import { useState } from "react";

export function BmiCalculatorTool() {
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("175");

  const w = parseFloat(weightKg) || 0;
  const hM = (parseFloat(heightCm) || 0) / 100;
  const bmi = w > 0 && hM > 0 ? w / (hM * hM) : 0;

  const status =
    bmi === 0
      ? "—"
      : bmi < 18.5
      ? "Underweight"
      : bmi < 25
      ? "Healthy Weight"
      : bmi < 30
      ? "Overweight"
      : "Obese";

  const minHealthy = hM > 0 ? (18.5 * hM * hM).toFixed(1) : "—";
  const maxHealthy = hM > 0 ? (24.9 * hM * hM).toFixed(1) : "—";

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Weight (kg)
          </label>
          <input
            type="number"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Height (cm)
          </label>
          <input
            type="number"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
          <p className="text-xs font-semibold uppercase text-emerald-700">Your BMI</p>
          <p className="mt-1 text-3xl font-extrabold text-emerald-950">
            {bmi > 0 ? bmi.toFixed(1) : "—"}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
          <p className="text-xs font-semibold uppercase text-slate-500">Category</p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">{status}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
          <p className="text-xs font-semibold uppercase text-slate-500">Healthy Range</p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            {minHealthy}–{maxHealthy} kg
          </p>
        </div>
      </div>
    </div>
  );
}
