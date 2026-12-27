"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

export const FAVORITES_KEY = "pagyx_favorite_tools";
export const RECENTS_KEY = "pagyx_recent_tools";

export function readSlugList(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function writeSlugList(key: string, list: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // ignore storage quota / private mode errors
  }
}

export function RecentToolTracker({ slug }: { slug: string }) {
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const recents = readSlugList(RECENTS_KEY).filter((s) => s !== slug);
    writeSlugList(RECENTS_KEY, [slug, ...recents].slice(0, 8));
    setPinned(readSlugList(FAVORITES_KEY).includes(slug));
  }, [slug]);

  const togglePin = () => {
    const favs = readSlugList(FAVORITES_KEY);
    const next = favs.includes(slug)
      ? favs.filter((s) => s !== slug)
      : [slug, ...favs].slice(0, 12);
    writeSlugList(FAVORITES_KEY, next);
    setPinned(next.includes(slug));
  };

  return (
    <button
      type="button"
      onClick={togglePin}
      title={pinned ? "Remove from pinned favorites" : "Pin to homepage favorites"}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
        pinned
          ? "border-amber-300 bg-amber-50 text-amber-800"
          : "border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-amber-700"
      }`}
    >
      <Star
        className={`h-3.5 w-3.5 ${
          pinned ? "fill-amber-400 text-amber-500" : ""
        }`}
      />
      {pinned ? "Pinned" : "Pin tool"}
    </button>
  );
}
