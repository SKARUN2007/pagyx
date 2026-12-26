"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";

type Category = "length" | "weight" | "temperature" | "data" | "volume" | "speed" | "area" | "time";

const UNITS: Record<Category, { id: string; label: string; toBase: (v: number) => number; fromBase: (v: number) => number }[]> = {
  length: [
    { id: "m", label: "Meters (m)", toBase: (v) => v, fromBase: (v) => v },
    { id: "cm", label: "Centimeters (cm)", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
    { id: "in", label: "Inches (in)", toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
    { id: "ft", label: "Feet (ft)", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
    { id: "km", label: "Kilometers (km)", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    { id: "mi", label: "Miles (mi)", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
  ],
  weight: [
    { id: "kg", label: "Kilograms (kg)", toBase: (v) => v, fromBase: (v) => v },
    { id: "lbs", label: "Pounds (lbs)", toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 },
    { id: "g", label: "Grams (g)", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    { id: "oz", label: "Ounces (oz)", toBase: (v) => v * 0.0283495, fromBase: (v) => v / 0.0283495 },
  ],
  temperature: [
    { id: "c", label: "Celsius (°C)", toBase: (v) => v, fromBase: (v) => v },
    { id: "f", label: "Fahrenheit (°F)", toBase: (v) => ((v - 32) * 5) / 9, fromBase: (v) => (v * 9) / 5 + 32 },
    { id: "k", label: "Kelvin (K)", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
  ],
  data: [
    { id: "kb", label: "Kilobytes (KB)", toBase: (v) => v / 1024, fromBase: (v) => v * 1024 },
    { id: "mb", label: "Megabytes (MB)", toBase: (v) => v, fromBase: (v) => v },
    { id: "gb", label: "Gigabytes (GB)", toBase: (v) => v * 1024, fromBase: (v) => v / 1024 },
    { id: "tb", label: "Terabytes (TB)", toBase: (v) => v * 1024 * 1024, fromBase: (v) => v / (1024 * 1024) },
  ],
  volume: [
    { id: "l", label: "Liters (L)", toBase: (v) => v, fromBase: (v) => v },
    { id: "gal", label: "US Gallons (gal)", toBase: (v) => v * 3.78541, fromBase: (v) => v / 3.78541 },
    { id: "ml", label: "Milliliters (mL)", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  ],
  speed: [
    { id: "kmh", label: "km/h", toBase: (v) => v, fromBase: (v) => v },
    { id: "mph", label: "mph", toBase: (v) => v * 1.609344, fromBase: (v) => v / 1.609344 },
    { id: "ms", label: "m/s", toBase: (v) => v * 3.6, fromBase: (v) => v / 3.6 },
  ],
  area: [
    { id: "sqm", label: "Square Meters (m²)", toBase: (v) => v, fromBase: (v) => v },
    { id: "sqft", label: "Square Feet (ft²)", toBase: (v) => v * 0.092903, fromBase: (v) => v / 0.092903 },
    { id: "acre", label: "Acres", toBase: (v) => v * 4046.86, fromBase: (v) => v / 4046.86 },
  ],
  time: [
    { id: "min", label: "Minutes", toBase: (v) => v, fromBase: (v) => v },
    { id: "hr", label: "Hours", toBase: (v) => v * 60, fromBase: (v) => v / 60 },
    { id: "day", label: "Days", toBase: (v) => v * 1440, fromBase: (v) => v / 1440 },
    { id: "sec", label: "Seconds", toBase: (v) => v / 60, fromBase: (v) => v * 60 },
  ],
};

export function UnitConverterTool({
  defaultCategory = "length",
  defaultFrom,
  defaultTo,
}: {
  defaultCategory?: Category;
  defaultFrom?: string;
  defaultTo?: string;
} = {}) {
  const [cat, setCat] = useState<Category>(defaultCategory);
  const [fromId, setFromId] = useState(defaultFrom || UNITS[defaultCategory][0].id);
  const [toId, setToId] = useState(defaultTo || UNITS[defaultCategory][1].id);
  const [val, setVal] = useState("1");

  const list = UNITS[cat];
  const fromUnit = list.find((u) => u.id === fromId) || list[0];
  const toUnit = list.find((u) => u.id === toId) || list[1];

  const num = parseFloat(val);
  const converted = Number.isNaN(num)
    ? ""
    : Number(toUnit.fromBase(fromUnit.toBase(num)).toFixed(6)).toString();

  const switchCat = (next: Category) => {
    setCat(next);
    setFromId(UNITS[next][0].id);
    setToId(UNITS[next][1].id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(UNITS) as Category[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => switchCat(c)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold capitalize transition ${
              cat === c
                ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-11 items-end">
        <div className="sm:col-span-5 space-y-2">
          <label className="block text-xs font-semibold uppercase text-slate-500">From</label>
          <select
            value={fromUnit.id}
            onChange={(e) => setFromId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          >
            {list.map((u) => (
              <option key={u.id} value={u.id}>{u.label}</option>
            ))}
          </select>
          <input
            type="number"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg font-bold text-slate-900"
          />
        </div>

        <div className="sm:col-span-1 flex justify-center pb-2">
          <button
            type="button"
            onClick={() => {
              setFromId(toUnit.id);
              setToId(fromUnit.id);
            }}
            className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
            title="Swap units"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>
        </div>

        <div className="sm:col-span-5 space-y-2">
          <label className="block text-xs font-semibold uppercase text-slate-500">To</label>
          <select
            value={toUnit.id}
            onChange={(e) => setToId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          >
            {list.map((u) => (
              <option key={u.id} value={u.id}>{u.label}</option>
            ))}
          </select>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-lg font-extrabold text-emerald-900">
            {converted || "—"}
          </div>
        </div>
      </div>
    </div>
  );
}
