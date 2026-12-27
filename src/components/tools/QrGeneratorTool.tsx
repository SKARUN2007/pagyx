"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";
import { downloadBlob } from "@/lib/pdf-utils";

type QrMode = "url" | "wifi" | "whatsapp" | "text";

export function QrGeneratorTool({
  defaultMode = "url",
}: {
  defaultMode?: QrMode;
}) {
  const [mode, setMode] = useState<QrMode>(defaultMode);
  const [text, setText] = useState("https://pagyx.site");
  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPass, setWifiPass] = useState("");
  const [wifiEnc, setWifiEnc] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [waPhone, setWaPhone] = useState("");
  const [waMsg, setWaMsg] = useState("Hi!");
  const [fgColor, setFgColor] = useState("#0f172a");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [pngUrl, setPngUrl] = useState("");

  const payload =
    mode === "wifi"
      ? `WIFI:T:${wifiEnc};S:${wifiSsid};P:${wifiPass};;`
      : mode === "whatsapp"
      ? `https://wa.me/${waPhone.replace(/[^0-9]/g, "")}${
          waMsg ? `?text=${encodeURIComponent(waMsg)}` : ""
        }`
      : text;

  useEffect(() => {
    if (!payload.trim()) {
      setPngUrl("");
      return;
    }
    QRCode.toDataURL(payload, {
      width: 600,
      margin: 2,
      color: { dark: fgColor, light: bgColor },
    })
      .then(setPngUrl)
      .catch(() => setPngUrl(""));
  }, [payload, fgColor, bgColor]);

  const downloadPng = () => {
    if (!pngUrl) return;
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `pagyx-qr-${mode}.png`;
    a.click();
  };

  const downloadSvg = async () => {
    if (!payload.trim()) return;
    const svg = await QRCode.toString(payload, {
      type: "svg",
      margin: 2,
      color: { dark: fgColor, light: bgColor },
    });
    downloadBlob(new Blob([svg], { type: "image/svg+xml" }), `pagyx-qr-${mode}.svg`);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-7 space-y-5">
        <div className="grid grid-cols-4 gap-2">
          {(
            [
              { id: "url", label: "URL" },
              { id: "wifi", label: "Wi-Fi" },
              { id: "whatsapp", label: "WhatsApp" },
              { id: "text", label: "Text" },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-xl border py-2 text-xs font-semibold transition ${
                mode === m.id
                  ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {mode === "wifi" ? (
          <div className="space-y-3">
            <input
              type="text"
              value={wifiSsid}
              onChange={(e) => setWifiSsid(e.target.value)}
              placeholder="Wi-Fi Network Name (SSID)"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
            <input
              type="password"
              value={wifiPass}
              onChange={(e) => setWifiPass(e.target.value)}
              placeholder="Wi-Fi Password (stays 100% local)"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
            <select
              value={wifiEnc}
              onChange={(e) => setWifiEnc(e.target.value as "WPA" | "WEP" | "nopass")}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white"
            >
              <option value="WPA">WPA / WPA2 / WPA3</option>
              <option value="WEP">WEP</option>
              <option value="nopass">Open (No Password)</option>
            </select>
          </div>
        ) : mode === "whatsapp" ? (
          <div className="space-y-3">
            <input
              type="text"
              value={waPhone}
              onChange={(e) => setWaPhone(e.target.value)}
              placeholder="Phone with country code (e.g. 15551234567)"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              value={waMsg}
              onChange={(e) => setWaMsg(e.target.value)}
              placeholder="Pre-filled message"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
          </div>
        ) : (
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={mode === "url" ? "https://your-site.com" : "Enter any text..."}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
          />
        )}

        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            Foreground
            <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} className="h-8 w-10 rounded border" />
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            Background
            <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-8 w-10 rounded border" />
          </label>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-6">
        {pngUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={pngUrl}
            alt="Generated QR Code"
            className="h-52 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xs"
          />
        ) : (
          <div className="flex h-52 w-52 items-center justify-center rounded-xl border border-dashed border-slate-300 text-xs text-slate-400">
            Enter data to generate QR
          </div>
        )}
        <div className="mt-5 flex w-full gap-2">
          <button
            type="button"
            onClick={downloadPng}
            disabled={!pngUrl}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 py-2.5 text-xs font-semibold text-white hover:bg-indigo-600 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            PNG
          </button>
          <button
            type="button"
            onClick={downloadSvg}
            disabled={!pngUrl}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            SVG Vector
          </button>
        </div>
      </div>
    </div>
  );
}
