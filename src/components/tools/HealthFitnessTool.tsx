"use client";

import { useState } from "react";

export function HealthFitnessTool() {
  const [age, setAge] = useState("28");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [activity, setActivity] = useState("1.55");
  const [gender, setGender] = useState<"m" | "f">("m");

  const a = parseFloat(age) || 25;
  const w = parseFloat(weight) || 70;
  const h = parseFloat(height) || 175;
  const act = parseFloat(activity) || 1.55;

  // Mifflin-St Jeor BMR
  const bmr = Math.round(10 * w + 6.25 * h - 5 * a + (gender === "m" ? 5 : -161));
  const tdee = Math.round(bmr * act);
  const waterLiters = (w * 0.035).toFixed(1);
  const proteinG = Math.round(w * 1.6);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as "m" | "f")}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value="m">Male</option>
            <option value="f">Female</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Age</label>
          <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Weight (kg)</label>
          <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Height (cm)</label>
          <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Activity</label>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value="1.2">Sedentary</option>
            <option value="1.375">Light (1-3d/wk)</option>
            <option value="1.55">Moderate (3-5d/wk)</option>
            <option value="1.725">Active (6-7d/wk)</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
          <p className="text-xs font-semibold uppercase text-emerald-700">Daily Calories (TDEE)</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-950">{tdee} kcal</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
          <p className="text-xs font-semibold uppercase text-slate-500">Resting BMR</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{bmr} kcal</p>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5 text-center">
          <p className="text-xs font-semibold uppercase text-sky-700">Water Intake</p>
          <p className="mt-1 text-2xl font-extrabold text-sky-950">{waterLiters} L/day</p>
        </div>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-center">
          <p className="text-xs font-semibold uppercase text-indigo-700">Daily Protein</p>
          <p className="mt-1 text-2xl font-extrabold text-indigo-950">{proteinG} g</p>
        </div>
      </div>
    </div>
  );
}
