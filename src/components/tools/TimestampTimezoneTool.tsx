"use client";

import { useState } from "react";

const ZONES = [
  { id: "UTC", label: "UTC / GMT", offset: 0 },
  { id: "America/New_York", label: "New York (EST/EDT)", offset: -5 },
  { id: "America/Los_Angeles", label: "Los Angeles (PST/PDT)", offset: -8 },
  { id: "Europe/London", label: "London (GMT/BST)", offset: 0 },
  { id: "Europe/Berlin", label: "Berlin / Paris (CET)", offset: 1 },
  { id: "Asia/Dubai", label: "Dubai (GST)", offset: 4 },
  { id: "Asia/Kolkata", label: "India (IST)", offset: 5.5 },
  { id: "Asia/Singapore", label: "Singapore (SGT)", offset: 8 },
  { id: "Asia/Tokyo", label: "Tokyo (JST)", offset: 9 },
  { id: "Australia/Sydney", label: "Sydney (AEST)", offset: 10 },
];

export function TimestampTimezoneTool({
  defaultZone = "Asia/Kolkata",
}: {
  defaultZone?: string;
} = {}) {
  const [epoch, setEpoch] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [zone, setZone] = useState(defaultZone);

  const sec = Number(epoch);
  const date = Number.isFinite(sec) ? new Date(sec * 1000) : null;

  const formatInZone = (d: Date, tz: string) => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        dateStyle: "medium",
        timeStyle: "medium",
      }).format(d);
    } catch {
      return d.toUTCString();
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Unix Timestamp (Seconds)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={epoch}
              onChange={(e) => setEpoch(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm font-bold"
            />
            <button
              type="button"
              onClick={() => setEpoch(String(Math.floor(Date.now() / 1000)))}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Now
            </button>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
            Target Timezone
          </label>
          <select
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          >
            {ZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {date && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5">
            <p className="text-xs font-semibold uppercase text-indigo-700">
              Selected Timezone ({zone})
            </p>
            <p className="mt-1 font-mono text-base font-extrabold text-indigo-950">
              {formatInZone(date, zone)}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase text-slate-500">
              ISO 8601 (UTC)
            </p>
            <p className="mt-1 font-mono text-sm font-bold text-slate-900">
              {date.toISOString()}
            </p>
          </div>
        </div>
      )}

      {date && (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {ZONES.map((z) => (
            <div
              key={z.id}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
            >
              <p className="text-[11px] font-bold text-slate-500">{z.label}</p>
              <p className="font-mono text-xs font-semibold text-slate-900 mt-0.5">
                {formatInZone(date, z.id)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
