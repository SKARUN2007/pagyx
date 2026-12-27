"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

type TextAction =
  | "slug"
  | "reverse"
  | "sort"
  | "emails"
  | "urls"
  | "morse"
  | "rot13"
  | "lorem";

const MORSE: Record<string, string> = {
  a: ".-", b: "-...", c: "-.-.", d: "-..", e: ".", f: "..-.", g: "--.", h: "....",
  i: "..", j: ".---", k: "-.-", l: ".-..", m: "--", n: "-.", o: "---", p: ".--.",
  q: "--.-", r: ".-.", s: "...", t: "-", u: "..-", v: "...-", w: ".--", x: "-..-",
  y: "-.--", z: "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--",
  "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
};

export function TextStudioTool({
  defaultAction = "slug",
}: {
  defaultAction?: TextAction;
} = {}) {
  const [action, setAction] = useState<TextAction>(defaultAction);
  const [input, setInput] = useState(
    "Hello World! Contact hello@pagyx.site or visit https://pagyx.site today."
  );
  const [copied, setCopied] = useState(false);

  const compute = (): string => {
    switch (action) {
      case "slug":
        return input
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-");
      case "reverse":
        return Array.from(input).reverse().join("");
      case "sort":
        return input
          .split(/\r?\n/)
          .sort((a, b) => a.localeCompare(b))
          .join("\n");
      case "emails": {
        const m = input.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g);
        return m ? Array.from(new Set(m)).join("\n") : "No emails found.";
      }
      case "urls": {
        const m = input.match(/https?:\/\/[^\s]+/g);
        return m ? Array.from(new Set(m)).join("\n") : "No URLs found.";
      }
      case "morse":
        return input
          .toLowerCase()
          .split("")
          .map((ch) => (ch === " " ? "/" : MORSE[ch] || ""))
          .filter(Boolean)
          .join(" ");
      case "rot13":
        return input.replace(/[a-zA-Z]/g, (c) => {
          const base = c <= "Z" ? 65 : 97;
          return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
        });
      case "lorem":
        return "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
    }
  };

  const output = compute();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "slug", label: "URL Slug" },
            { id: "reverse", label: "Reverse Text" },
            { id: "sort", label: "Sort Lines A–Z" },
            { id: "emails", label: "Extract Emails" },
            { id: "urls", label: "Extract URLs" },
            { id: "morse", label: "Morse Code" },
            { id: "rot13", label: "ROT13 Cipher" },
            { id: "lorem", label: "Lorem Ipsum" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setAction(m.id)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              action === m.id
                ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {action !== "lorem" && (
        <textarea
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm"
        />
      )}

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold uppercase text-slate-500">Output</span>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(output);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <textarea
          readOnly
          rows={5}
          value={output}
          className="w-full rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs sm:text-sm text-emerald-300"
        />
      </div>
    </div>
  );
}
