import Link from "next/link";
import { PagyxLogo } from "@/components/PagyxLogo";
import { ALL_TOOL_ROUTES } from "@/lib/presets";

const COLUMNS = [
  {
    title: "PDF Suite",
    links: [
      { href: "/tools/merge-pdf", label: "Merge PDF" },
      { href: "/tools/split-pdf", label: "Split PDF" },
      { href: "/tools/organize-pdf", label: "Organize & Delete" },
      { href: "/tools/compress-pdf", label: "Compress PDF" },
      { href: "/tools/crop-pdf", label: "Crop PDF" },
      { href: "/tools/redact-pdf", label: "Redact PDF" },
      { href: "/tools/sign-pdf", label: "Sign PDF" },
    ],
  },
  {
    title: "Convert & Images",
    links: [
      { href: "/tools/pdf-to-word", label: "PDF to Word (.docx)" },
      { href: "/tools/pdf-to-image", label: "PDF to JPG / PNG" },
      { href: "/tools/image-to-pdf", label: "JPG / PNG to PDF" },
      { href: "/tools/compress-image", label: "Compress Image" },
      { href: "/tools/convert-image", label: "Image Converter" },
      { href: "/tools/resize-image", label: "Resize Image" },
      { href: "/tools/strip-exif", label: "Strip Photo GPS" },
    ],
  },
  {
    title: "QR, Calc & Dev",
    links: [
      { href: "/tools/qr-generator", label: "QR Code Generator" },
      { href: "/tools/password-generator", label: "Password Generator" },
      { href: "/tools/hash-generator", label: "SHA-256 Checksum" },
      { href: "/tools/unit-converter", label: "Unit Converter" },
      { href: "/tools/percentage-calculator", label: "GST & Margin Calc" },
      { href: "/tools/json-formatter", label: "JSON Formatter" },
      { href: "/tools/jwt-decoder", label: "JWT Decoder" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/templates", label: "Free PDF Templates" },
      { href: "/privacy-check", label: "File Privacy Inspector" },
      { href: "/workflows", label: "Workflow Packs" },
      { href: "/guides", label: "Privacy Guides" },
      { href: "/about", label: "About & Contact" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-16">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <PagyxLogo className="h-9 w-9 transition-transform group-hover:scale-105" />
              <span className="text-xl font-extrabold tracking-tight text-slate-950">
                Pag<span className="text-indigo-600">yx</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm text-slate-600 leading-relaxed">
              {ALL_TOOL_ROUTES.length.toLocaleString()}+ fast, private tools running directly inside your browser.
              Zero uploads, zero servers, free forever.
            </p>
            <div className="pt-1">
              <Link
                href="/support"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition"
              >
                Support, Sponsor &amp; Team Self-Host →
              </Link>
            </div>
          </div>

          {/* 4 Evenly Balanced Link Columns */}
          <div className="sm:col-span-2 lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3.5">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="hover:text-indigo-600 transition"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500">
          <p>© 2026 Pagyx. Built for complete document privacy.</p>
          <p>
            Open your browser&apos;s Network tab while processing any file to verify 0 bytes are uploaded.
          </p>
        </div>
      </div>
    </footer>
  );
}
