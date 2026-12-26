import Link from "next/link";
import { BespokeToolIcon } from "@/components/ToolIcons";
import { ToolIconName } from "@/lib/tools";

const ITEMS: { icon: ToolIconName; label: string; href: string }[] = [
  { icon: "EyeOff", label: "Redact Bank Statements", href: "/tools/redact-bank-statement-pdf" },
  { icon: "Lock", label: "Encrypt Tax Returns (AES-256)", href: "/tools/encrypt-pdf-aes-256" },
  { icon: "PenTool", label: "Sign Legal Contracts", href: "/tools/sign-contract-pdf" },
  { icon: "Minimize2", label: "Compress Resume to 200KB", href: "/tools/compress-pdf-to-200kb" },
  { icon: "ImgExif", label: "Strip Photo GPS Location", href: "/tools/strip-exif" },
  { icon: "Crop", label: "Crop 4×6 Shipping Labels", href: "/tools/crop-shipping-label-4x6" },
  { icon: "QrCode", label: "Offline Wi-Fi QR Codes", href: "/tools/wifi-qr-generator" },
  { icon: "JwtDec", label: "Local JWT Token Decoder", href: "/tools/jwt-decoder" },
  { icon: "FileText", label: "PDF to Word (.docx)", href: "/tools/pdf-to-word" },
  { icon: "FileHash", label: "SHA-256 File Checksum", href: "/tools/hash-generator" },
];

export function ToolMarquee() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="border-b border-slate-200/90 bg-white/95 py-4 overflow-hidden">
      <div className="marquee-mask mx-auto max-w-7xl overflow-hidden">
        <div className="animate-marquee items-center gap-3.5">
          {doubled.map(({ icon, label, href }, idx) => (
            <Link
              key={`${label}-${idx}`}
              href={href}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white pl-2 pr-4 py-1.5 text-xs font-bold text-slate-800 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md hover:text-indigo-700"
            >
              <BespokeToolIcon
                name={icon}
                className="h-7 w-7 shrink-0 drop-shadow-xs transition-transform duration-200 group-hover:scale-110"
              />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
