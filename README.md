<div align="center">

<a href="https://pagyx.site">
  <img src="public/pagyx-logo.png" alt="Pagyx Logo" width="84" height="84" />
</a>

# Pagyx

**1,091+ Free, Offline, Privacy-First Browser Tools — Zero Uploads, Free Forever.**

[![Live App](https://img.shields.io/badge/Live-pagyx.site-4F46E5?style=for-the-badge&logo=vercel&logoColor=white)](https://pagyx.site)
[![Tools](https://img.shields.io/badge/Tools-1%2C091%2B-10B981?style=for-the-badge)](https://pagyx.site)
[![Zero Uploads](https://img.shields.io/badge/Uploads-0%20Bytes-0F172A?style=for-the-badge&logo=shield&logoColor=10B981)](https://pagyx.site/privacy)
[![Offline PWA](https://img.shields.io/badge/PWA-Offline%20Ready-6366F1?style=for-the-badge)](https://pagyx.site)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](LICENSE)

[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Buy Me a Coffee](https://img.shields.io/badge/Support-Buy%20Me%20a%20Coffee-FFDD00?style=flat-square&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/Arun_Amuthan_SK)

<br />

<a href="https://pagyx.site">
  <img src="docs/banner.png" alt="Pagyx — 1,091+ Offline Privacy-First Browser Tools" width="100%" />
</a>

</div>

---

## Why Pagyx?

Every day, millions of people upload bank statements, tax returns, resumes, IDs, and signed contracts to random "free" PDF websites—only to hit a paywall or leave private files sitting on someone else's server.

**Pagyx runs 100% inside your browser tab.**

- **0 bytes uploaded** — Open DevTools → Network tab (or turn on **Airplane Mode**) and verify it yourself.
- **No sign-ups, no paywalls, no watermarks** — Every tool, template, and OCR engine is free forever.
- **Installable Offline App (PWA)** — Works on desktop Chrome/Edge/Brave, Android, and iOS Safari even with no internet connection.
- **Blazing Fast** — 1,115 statically generated pages with per-tool code splitting (`next/dynamic`) and instant client-side processing.

---

## What's Inside

| Module | Highlights |
| :--- | :--- |
| **Complete PDF Vault** | Merge, Split, Compress (`100KB` / `200KB` / `500KB` visa & portal presets), Edit & Fill Forms, Permanent Redact, Sign, Crop, Organize Pages, Compare Two PDFs, PDF ↔ Word (`.docx`), PDF → Excel/CSV, PDF ↔ JPG/PNG, Watermark, Page Numbers, and real **AES-256 Encryption**. |
| **Offline 46-Language OCR** | Extract editable text from scanned PDFs and images locally via `tesseract.js` v7 — **46 single-language** (Tamil, Hindi, English, Arabic, Chinese, Japanese, Korean, Spanish, French, German, and more) + **10 bilingual** modes with automatic 2.5× upscaling & contrast sharpening. |
| **8 Offline Business PDF Templates** | Freelance Invoice (logo + GST/tax), ATS Resume, Client Quotation, Cover Letter, Payment Receipt, House Rent Receipt, Mutual NDA, and Certificates — generated as crisp vector PDFs locally. |
| **Image & Passport Photo Suite** | Passport & Visa Photo Maker (India / US / UK / Schengen `35×45 mm`, `2×2 in` + printable 4×6 sheets), EXIF/GPS Metadata Stripper, Format Converter (WebP / PNG / JPG / AVIF), Resizer, Compressor, and Image-to-Text (`Ctrl+V` / `Cmd+V` paste). |
| **File Privacy Inspector** | Inspect hidden PDF author/creator metadata and phone photo EXIF/GPS coordinates, then strip them cleanly in one click. |
| **50 Core Engines · 1,091+ Tools** | Instant offline tools across **PDF**, **Image**, **QR & Barcodes** (Wi-Fi, vCard, UPI, URL), **Finance & Tax** (EMI, SIP, GST, Compound Interest, Salary), **Health & Fitness**, **Developer & Code** (JSON, JWT, Base64, Regex, Diff, SHA-256), **Text**, **Unit Converters**, and **Security**. |
| **Personalization & Workflow Packs** | Star favorite tools, jump back to recent tools (saved locally in `localStorage`), or run curated multi-step Workflow Packs. |
| **Chrome Extension** | Quick-launch popup extension in [`chrome-extension/`](chrome-extension/) for 1-click access to top offline tools from any tab. |

---

## Architecture & Privacy Verification

```text
Your Device (Browser Tab / Installed PWA)
├── Next.js 16 Static Shell (1,115 pre-rendered routes + SW v4 offline cache)
├── @cantoo/pdf-lib + pdfjs-dist  ──► Local PDF editing, merging, AES-256 encryption & rendering
├── tesseract.js v7 (WASM)        ──► Local 46-language & 10-bilingual OCR
├── Canvas / Web Crypto / JSZip   ──► Local image processing, EXIF stripping, DOCX/ZIP export & hashing
└── Network Upload                ──► 0 bytes sent to any server
```

### Verify Zero-Upload Privacy Yourself
1. Visit **[pagyx.site](https://pagyx.site)** and open any tool (e.g., `/tools/merge-pdf`).
2. Turn on **Airplane Mode** or set DevTools → Network to **Offline**.
3. Drop your files and run the tool — everything completes locally and downloads directly from browser memory.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, Static Generation, Turbopack) |
| **UI & Styling** | [React 19](https://react.dev), [TypeScript 5](https://www.typescriptlang.org), [Tailwind CSS v4](https://tailwindcss.com), [Lucide Icons](https://lucide.dev) |
| **PDF Engine** | [`@cantoo/pdf-lib`](https://www.npmjs.com/package/@cantoo/pdf-lib), [`pdfjs-dist`](https://mozilla.github.io/pdf.js/) |
| **Offline OCR** | [`tesseract.js` v7](https://tesseract.projectnaptha.com/) |
| **Packaging & QR** | [`jszip`](https://stuk.github.io/jszip/), [`qrcode`](https://www.npmjs.com/package/qrcode) |
| **Offline / PWA** | Custom iOS Safari-safe Service Worker (`public/sw.js`) + Web App Manifest |
| **Hosting** | [Vercel](https://vercel.com) |

---

## Getting Started (Local Development)

### Prerequisites
- **Node.js 20+** and **npm**

### 1. Clone & Install
```bash
git clone https://github.com/SKARUN2007/pagyx.git
cd pagyx
npm install
```

### 2. Configure Environment Variables (Optional)
```bash
cp .env.example .env.local
```
All tools work out of the box with zero environment variables. Optional variables in [`.env.example`](.env.example):
- `NEXT_PUBLIC_SITE_URL` — Canonical URL for `sitemap.xml` and `robots.txt` (default: `https://pagyx.site`)
- `NEXT_PUBLIC_TIP_URL` — Optional support/tip link
- `NEXT_PUBLIC_SPONSOR_EMAIL` — Optional sponsor/contact email

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build
```bash
npm run build
npm start
```

---

## Chrome Extension

The repository includes a lightweight Manifest V3 Chrome Extension in [`chrome-extension/`](chrome-extension/).

1. Open `chrome://extensions` in Chrome, Brave, or Edge.
2. Enable **Developer mode** (top right).
3. Click **Load unpacked** and select the `chrome-extension/` folder.

---

## Project Structure

```text
pagyx/
├── src/
│   ├── app/                  # Next.js App Router pages, sitemap, manifest, layout
│   ├── components/
│   │   ├── tools/            # 50 lazy-loaded offline tool engines (ToolRenderer.tsx)
│   │   └── ...               # Header, ToolGrid, BentoShowcase, ServiceWorkerRegister
│   └── lib/
│       ├── tools.ts          # 50 core tool definitions & categories
│       ├── presets.ts        # Preset engine wiring 1,091+ specialized tool routes
│       ├── extra-presets.ts  # 510+ exact offline preset configurations
│       ├── templates.ts      # 8 offline business PDF document templates
│       ├── pdf-to-docx.ts    # Layout-aware OOXML (.docx) builder + table detection
│       ├── ocr-languages.ts  # 46 single-language + 10 bilingual OCR definitions
│       └── guides.ts         # Privacy guides & workflow packs
├── public/                   # PWA icons, Service Worker (sw.js), PDF.js worker
├── chrome-extension/         # Manifest V3 quick-launch browser extension
└── docs/                     # Repository documentation assets
```

---

## Support & Contributing

- **Try Pagyx Live:** [https://pagyx.site](https://pagyx.site)
- **Found a bug or want a new 100%-offline tool?** Open an [Issue](https://github.com/SKARUN2007/pagyx/issues) or submit a Pull Request.
- **Support the Project:** If Pagyx saved you time or protected your documents, consider [buying me a coffee](https://www.buymeacoffee.com/Arun_Amuthan_SK) or starring this repository!

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

<div align="center">
  <sub>Built with privacy in mind by <a href="https://github.com/SKARUN2007">Arun Amuthan SK</a> · <a href="https://pagyx.site">pagyx.site</a></sub>
</div>
