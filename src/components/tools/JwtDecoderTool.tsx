"use client";

import { useState } from "react";

function decodeBase64Url(part: string): string {
  const padded = part.replace(/-/g, "+").replace(/_/g, "/").padEnd(
    part.length + ((4 - (part.length % 4)) % 4),
    "="
  );
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function JwtDecoderTool() {
  const [token, setToken] = useState(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlBhZ3l4IFVzZXIiLCJvZmZsaW5lIjp0cnVlfQ.signature"
  );

  let header = "";
  let payload = "";
  let error: string | null = null;

  if (token.trim()) {
    try {
      const parts = token.trim().split(".");
      if (parts.length < 2) throw new Error("JWT must have at least 2 dot-separated segments.");
      header = JSON.stringify(JSON.parse(decodeBase64Url(parts[0])), null, 2);
      payload = JSON.stringify(JSON.parse(decodeBase64Url(parts[1])), null, 2);
    } catch (e) {
      error = e instanceof Error ? e.message : "Invalid JWT format.";
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
          Paste JWT Token (decoded 100% locally — never sent to any server)
        </label>
        <textarea
          rows={4}
          value={token}
          onChange={(e) => setToken(e.target.value)}
          spellCheck={false}
          className="w-full rounded-2xl border border-slate-300 bg-white p-4 font-mono text-xs break-all"
        />
      </div>

      {error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
          {error}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase text-indigo-600 mb-1.5">Header</p>
            <pre className="rounded-2xl bg-slate-950 p-4 font-mono text-xs text-indigo-300 overflow-x-auto">
              {header}
            </pre>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-emerald-600 mb-1.5">Payload</p>
            <pre className="rounded-2xl bg-slate-950 p-4 font-mono text-xs text-emerald-300 overflow-x-auto">
              {payload}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
