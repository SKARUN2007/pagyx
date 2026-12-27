import { ToolMeta } from "@/lib/tools";

export function BespokeToolIcon({
  name,
  className = "h-12 w-12",
}: {
  name: ToolMeta["icon"];
  className?: string;
}) {
  switch (name) {
    /* 1. Merge PDF — Two sheets fusing into one unified indigo emblem */
    case "Combine":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-merge" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#3730A3" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-merge)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" />
          {/* Left & right incoming sheets */}
          <rect x="10" y="12" width="13" height="16" rx="3" fill="white" fillOpacity="0.35" />
          <rect x="25" y="12" width="13" height="16" rx="3" fill="white" fillOpacity="0.35" />
          {/* Unified center sheet */}
          <rect x="15" y="17" width="18" height="20" rx="3.5" fill="white" />
          <path d="M20 24H28M24 20V28" stroke="#4338CA" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    /* 2. Split PDF — Crisp page cleanly dividing into two glowing halves */
    case "Scissors":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-split" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-split)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="10" y="13" width="11" height="22" rx="3" fill="white" />
          <rect x="27" y="13" width="11" height="22" rx="3" fill="white" fillOpacity="0.75" />
          <path d="M24 10V38" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3.5" />
          <path d="M13.5 24H17.5M30.5 24H34.5" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    /* 3. Organize & Delete Pages — 4-page mini storyboard grid with active accent tile */
    case "LayoutGrid":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-org" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-org)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="11" y="11" width="11" height="12" rx="2.5" fill="white" />
          <rect x="26" y="11" width="11" height="12" rx="2.5" fill="white" fillOpacity="0.45" />
          <rect x="11" y="26" width="11" height="11" rx="2.5" fill="white" fillOpacity="0.75" />
          <rect x="26" y="26" width="11" height="11" rx="2.5" fill="#A5F3FC" />
          <path d="M29.5 31.5H33.5M31.5 29.5V33.5" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    /* 4. Compress PDF — Inward compression arrows squeezing a crisp document core */
    case "Minimize2":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-comp" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-comp)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="17" y="17" width="14" height="14" rx="3.5" fill="white" />
          <path d="M10 10L16 16M16 16H11.5M16 16V11.5" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M38 38L32 32M32 32H36.5M32 32V36.5" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21.5 24H26.5" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    /* 5. Rotate PDF — Tilted document inside a crisp circular rotation arc */
    case "RotateCw":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-rot" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-rot)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="16" y="16" width="16" height="16" rx="3.5" fill="white" fillOpacity="0.92" />
          <path d="M35 20A12 12 0 1 0 34 30" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M35.5 14.5V20.5H29.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 6. Crop PDF — Precision overlapping crop brackets with highlighted inner canvas */
    case "Crop":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-crop" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#84CC16" />
              <stop offset="100%" stopColor="#3F6212" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-crop)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="16" y="16" width="16" height="16" rx="2" fill="white" fillOpacity="0.3" />
          <path d="M16 10V32H38" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 16H32V38" stroke="#ECFCCB" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 7. PDF to Word / Text — Crisp blue document with bold W ribbon & text lines */
    case "FileText":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-word" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-word)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <path d="M14 10H27L35 18V36C35 37.1 34.1 38 33 38H14C12.9 38 12 37.1 12 36V12C12 10.9 12.9 10 14 10Z" fill="white" />
          <path d="M27 10V18H35L27 10Z" fill="#BFDBFE" />
          <path d="M17 22H30M17 27H30M17 32H24" stroke="#1D4ED8" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );

    /* 8. PDF to JPG / PNG — Crisp framed landscape mountain & sun photo badge */
    case "Image":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-p2i" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-p2i)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" />
          <rect x="11" y="12" width="26" height="24" rx="4" fill="white" />
          <circle cx="18.5" cy="19.5" r="2.6" fill="#F59E0B" />
          <path d="M13 33L21.5 23.5L27 29L30.5 25.5L35 33H13Z" fill="#D97706" />
        </svg>
      );

    /* 9. JPG / PNG to PDF — Photo frame transforming into a crisp folded document */
    case "FileImage":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-i2p" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#5B21B6" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-i2p)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="10" y="13" width="16" height="16" rx="3" fill="white" fillOpacity="0.4" />
          <path d="M20 15H30L37 22V35C37 36.1 36.1 37 35 37H20C18.9 37 18 36.1 18 35V17C18 15.9 18.9 15 20 15Z" fill="white" />
          <circle cx="24" cy="24" r="2" fill="#7C3AED" />
          <path d="M21 33L26 27.5L29.5 30.5L31.5 28.5L34 33H21Z" fill="#6D28D9" />
        </svg>
      );

    /* 10. Watermark PDF — Diagonal translucent stamp ribbon over a clean sheet */
    case "Stamp":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-wm" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#7E22CE" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-wm)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="13" y="10" width="22" height="28" rx="3.5" fill="white" fillOpacity="0.92" />
          <rect x="10" y="21" width="28" height="7" rx="3.5" transform="rotate(-22 24 24.5)" fill="#7E22CE" />
          <path d="M16 26.5L32 20" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    /* 11. Add Page Numbers — Crisp sheet with bold teal #1 footer badge */
    case "Hash":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-num" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-num)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="13" y="10" width="22" height="28" rx="3.5" fill="white" />
          <path d="M18 17H30M18 22H26" stroke="#99F6E4" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="19" y="27" width="10" height="7" rx="2" fill="#0F766E" />
          <path d="M23.8 29.2V32.2M22.5 30.2L23.8 29.2" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 12. Sign PDF — Flowing calligraphy signature stroke + sleek fountain nib */
    case "PenTool":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-sign" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-sign)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <path d="M11 32C14.5 25 18 25 19.5 29.5C21 33 24 27.5 26.5 29.5C29 31.5 32.5 29 36.5 29" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 12L35 19L23 31L16 32L17 25L28 12Z" fill="white" fillOpacity="0.92" />
          <path d="M26 14L33 21" stroke="#3730A3" strokeWidth="2" />
        </svg>
      );

    /* 13. Redact PDF — Crisp white document with bold solid black permanent censor bars */
    case "EyeOff":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-red" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-red)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="13" y="10" width="22" height="28" rx="3.5" fill="white" />
          <rect x="16.5" y="15.5" width="15" height="4.2" rx="1.2" fill="#0F172A" />
          <path d="M17 24H28" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="16.5" y="28" width="12" height="4.2" rx="1.2" fill="#0F172A" />
        </svg>
      );

    /* 14. Protect PDF — Deep obsidian AES-256 vault padlock with glowing emerald core */
    case "Lock":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-lock" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#090D16" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-lock)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.18" strokeWidth="1.5" />
          <path d="M18 21V16.5C18 13.2 20.7 10.5 24 10.5C27.3 10.5 30 13.2 30 16.5V21" stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="13.5" y="21" width="21" height="16" rx="4" fill="white" />
          <circle cx="24" cy="28" r="2.5" fill="#0F172A" />
          <path d="M24 29.5V33" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    /* 15. Unlock PDF — Open shackle padlock in vivid fuchsia-violet gradient */
    case "Unlock":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-unlock" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E879F9" />
              <stop offset="100%" stopColor="#A21CAF" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-unlock)" />
          <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
          <path d="M18 21V16.5C18 13.2 20.7 10.5 24 10.5C26.9 10.5 29.3 12.5 29.9 15.2" stroke="#FEF08A" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="13.5" y="21" width="21" height="16" rx="4" fill="white" />
          <circle cx="24" cy="28" r="2.5" fill="#86198F" />
          <path d="M24 29.5V33" stroke="#86198F" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    /* 16. Compress Image */
    case "ImgCompress":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-imgc" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-imgc)" />
          <rect x="12" y="13" width="24" height="22" rx="4" fill="white" />
          <circle cx="19" cy="20" r="2.2" fill="#10B981" />
          <path d="M14 32L21 24.5L26 29L29.5 26L34 32H14Z" fill="#047857" />
        </svg>
      );

    /* 17. Convert Image */
    case "ImgConvert":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-imgv" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#4338CA" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-imgv)" />
          <rect x="10" y="11" width="16" height="16" rx="3.5" fill="white" fillOpacity="0.45" />
          <rect x="22" y="21" width="16" height="16" rx="3.5" fill="white" />
          <path d="M29 13H34V18M19 35H14V30" stroke="#E0E7FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 18. Resize Image */
    case "ImgResize":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-imgr" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-imgr)" />
          <rect x="11" y="11" width="26" height="26" rx="4" stroke="white" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="14" y="20" width="14" height="14" rx="3" fill="white" />
          <path d="M28 14H34V20M34 14L27 21" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 19. Strip EXIF */
    case "ImgExif":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-exif" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F43F5E" />
              <stop offset="100%" stopColor="#9F1239" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-exif)" />
          <path d="M24 11C18.5 11 14 15.3 14 20.6C14 27.5 24 37 24 37C24 37 34 27.5 34 20.6C34 15.3 29.5 11 24 11Z" fill="white" fillOpacity="0.92" />
          <circle cx="24" cy="20.5" r="3.2" fill="#BE123C" />
          <path d="M12 12L36 36" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    /* 20. QR Code */
    case "QrCode":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#0F172A" />
          <rect x="11" y="11" width="10" height="10" rx="2" stroke="white" strokeWidth="2.4" />
          <rect x="14.5" y="14.5" width="3" height="3" fill="#34D399" />
          <rect x="27" y="11" width="10" height="10" rx="2" stroke="white" strokeWidth="2.4" />
          <rect x="30.5" y="14.5" width="3" height="3" fill="#34D399" />
          <rect x="11" y="27" width="10" height="10" rx="2" stroke="white" strokeWidth="2.4" />
          <rect x="14.5" y="30.5" width="3" height="3" fill="#34D399" />
          <rect x="27" y="27" width="4" height="4" rx="0.8" fill="white" />
          <rect x="33" y="27" width="4" height="4" rx="0.8" fill="#818CF8" />
          <rect x="27" y="33" width="4" height="4" rx="0.8" fill="#34D399" />
          <rect x="33" y="33" width="4" height="4" rx="0.8" fill="white" />
        </svg>
      );

    /* 21. Password Generator */
    case "KeyPass":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-key" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-key)" />
          <circle cx="18" cy="24" r="6" stroke="white" strokeWidth="2.8" />
          <path d="M24 24H37M33 24V29M37 24V28" stroke="#6EE7B7" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    /* 22. SHA-256 Hash */
    case "FileHash":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-hash" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-hash)" />
          <path d="M18 12L15 36M33 12L30 36M11 19H37M10 29H36" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    /* 23. UUID Generator */
    case "UuidGen":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-uuid" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-uuid)" />
          <rect x="10" y="15" width="28" height="7" rx="3" fill="white" />
          <rect x="10" y="26" width="20" height="7" rx="3" fill="#DDD6FE" />
          <circle cx="34.5" cy="29.5" r="3.5" fill="#34D399" />
        </svg>
      );

    /* 24. Word Counter */
    case "WordCount":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-wc" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-wc)" />
          <path d="M12 16H36M12 24H30M12 32H22" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <circle cx="33" cy="31" r="4.5" fill="#93C5FD" />
        </svg>
      );

    /* 25. Case Converter */
    case "CaseClean":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-case" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-case)" />
          <path d="M12 33L18.5 15L25 33M14.5 27.5H22.5" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35.5 24.5V33M35.5 27C34.5 25.5 33 25 31.5 25C29.3 25 28 26.8 28 29C28 31.2 29.3 33 31.5 33C33 33 34.5 32.3 35.5 31" stroke="#FEF3C7" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    /* 26. JSON Formatter */
    case "JsonFmt":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-json" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#115E59" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-json)" />
          <path d="M19 13C15.5 13 15 15.5 15 18V20.5C15 22.5 13 24 11.5 24C13 24 15 25.5 15 27.5V30C15 32.5 15.5 35 19 35" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M29 13C32.5 13 33 15.5 33 18V20.5C33 22.5 35 24 36.5 24C35 24 33 25.5 33 27.5V30C33 32.5 32.5 35 29 35" stroke="#99F6E4" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="24" r="2.2" fill="white" />
        </svg>
      );

    /* 27. CSV to JSON */
    case "CsvJson":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-csv" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#155E75" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-csv)" />
          <rect x="11" y="12" width="26" height="24" rx="4" stroke="white" strokeWidth="2.4" />
          <path d="M11 20H37M11 28H37M21 12V36" stroke="white" strokeOpacity="0.85" strokeWidth="2.2" />
        </svg>
      );

    /* 28. Unit Converter */
    case "UnitConv":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-unit" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-unit)" />
          <path d="M12 18H36M30 12L36 18L30 24" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 30H12M18 24L12 30L18 36" stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 29. Percentage / GST */
    case "PercentCalc":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-pct" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-pct)" />
          <circle cx="17" cy="17" r="4" stroke="white" strokeWidth="2.8" />
          <circle cx="31" cy="31" r="4" stroke="white" strokeWidth="2.8" />
          <path d="M33 15L15 33" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    /* 30. Age & Date */
    case "AgeDate":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-date" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-date)" />
          <rect x="11" y="14" width="26" height="23" rx="4" fill="white" />
          <path d="M11 21H37" stroke="#0369A1" strokeWidth="2.2" />
          <path d="M18 10V16M30 10V16" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="24" cy="29" r="3" fill="#0EA5E9" />
        </svg>
      );

    /* 31. BMI */
    case "BmiCalc":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-bmi" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-bmi)" />
          <path d="M12 25H17L20.5 16L25.5 32L29.5 22L32 25H36" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 32. Loan EMI */
    case "LoanEmi":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-emi" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-emi)" />
          <circle cx="24" cy="24" r="12" stroke="white" strokeWidth="2.6" />
          <path d="M24 16V32M28 19.5C28 17.8 26.2 17 24 17C21.8 17 20 18 20 19.8C20 23.5 28 22.5 28 26.5C28 28.5 26.2 29.5 24 29.5C21.8 29.5 20 28.5 20 27" stroke="#DDD6FE" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    /* 33. Color Picker */
    case "ColorPick":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-col" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-col)" />
          <circle cx="19" cy="21" r="6" fill="white" fillOpacity="0.9" />
          <circle cx="29" cy="21" r="6" fill="#FEF08A" fillOpacity="0.85" />
          <circle cx="24" cy="29" r="6" fill="#6EE7B7" fillOpacity="0.85" />
        </svg>
      );

    /* 34. Base64 */
    case "Base64":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#1E1B4B" />
          <rect x="10" y="13" width="28" height="22" rx="4" stroke="#818CF8" strokeWidth="2.4" />
          <path d="M16 21H22M16 27H32M26 21H32" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    /* 35. URL Encoder */
    case "UrlEnc":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-url" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-url)" />
          <path d="M20 28L28 20M18 18L14 22C11.8 24.2 11.8 27.8 14 30L18 34C20.2 36.2 23.8 36.2 26 34L28 32M30 30L34 26C36.2 23.8 36.2 20.2 34 18L30 14C27.8 11.8 24.2 11.8 22 14L20 16" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    /* 36. JWT Decoder */
    case "JwtDec":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-jwt" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-jwt)" />
          <path d="M24 10V38M12 17L36 31M36 17L12 31" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="24" r="4" fill="#FDA4AF" />
        </svg>
      );

    /* 37. Markdown to HTML */
    case "MdHtml":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#0F172A" />
          <path d="M12 31V17L18 24L24 17V31" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 17V31M28 27L32 31L36 27" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 38. Text Diff */
    case "TextDiff":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-diff" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-diff)" />
          <rect x="10" y="13" width="12" height="22" rx="3" fill="white" fillOpacity="0.45" />
          <rect x="26" y="13" width="12" height="22" rx="3" fill="white" />
          <path d="M29 20H35M32 17V23M29 28H35" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    /* 39. Regex Tester */
    case "RegexTest":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-reg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-reg)" />
          <path d="M18 13L12 35M36 13L30 35" stroke="#6EE7B7" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="24" cy="24" r="3.5" fill="white" />
          <path d="M24 16V19M24 29V32M19 24H16M32 24H29" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    /* 40. Number Base */
    case "NumBase":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#1E1B4B" />
          <rect x="11" y="13" width="10" height="10" rx="3" stroke="#818CF8" strokeWidth="2.4" />
          <path d="M31 13V23M28 15L31 13" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M16 26V36M13 28L16 26" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="27" y="26" width="10" height="10" rx="3" stroke="white" strokeWidth="2.4" />
        </svg>
      );

    /* 41. Clock & Timezone */
    case "ClockTz":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-tz" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-tz)" />
          <circle cx="24" cy="24" r="12" stroke="white" strokeWidth="2.6" />
          <path d="M24 16V24L30 27" stroke="#BAE6FD" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 42. Finance Chart */
    case "FinChart":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-fin" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-fin)" />
          <path d="M12 32L20 24L26 28L36 16" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M29 16H36V23" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 43. Health Pulse */
    case "HealthPulse":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-hp" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-hp)" />
          <path d="M24 35C24 35 12 27.5 12 19.5C12 15.8 14.8 13 18.2 13C20.5 13 22.6 14.3 24 16.3C25.4 14.3 27.5 13 29.8 13C33.2 13 36 15.8 36 19.5C36 27.5 24 35 24 35Z" fill="white" />
        </svg>
      );

    /* 44. Math Sigma */
    case "MathSigma":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-ms" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-ms)" />
          <path d="M33 14H15L25 24L15 34H33" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* 46. Edit & Fill PDF */
    case "EditPdf":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-editpdf" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-editpdf)" />
          <rect x="11" y="10" width="20" height="28" rx="3" fill="white" fillOpacity="0.92" />
          <path d="M15 17H26M15 22H23M15 27H20" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M25 32L34 23L37 26L28 35H25V32Z" fill="#34D399" />
        </svg>
      );

    /* 47. PDF to Excel / CSV */
    case "PdfExcel":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-pdfxls" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-pdfxls)" />
          <rect x="10" y="12" width="28" height="24" rx="3.5" fill="white" fillOpacity="0.95" />
          <path d="M10 19H38M10 27H38M20 12V36M29 12V36" stroke="#059669" strokeWidth="2" />
        </svg>
      );

    /* 48. Passport Photo Maker */
    case "PassportId":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-passid" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-passid)" />
          <rect x="12" y="10" width="24" height="28" rx="4" fill="white" />
          <circle cx="24" cy="20" r="5" fill="#2563EB" />
          <path d="M16 33C16.8 28.8 20 27 24 27C28 27 31.2 28.8 32 33" fill="#2563EB" />
        </svg>
      );

    /* 49. Image to Text OCR */
    case "OcrScan":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-ocr" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-ocr)" />
          <path d="M11 17V13C11 11.9 11.9 11 13 11H17M31 11H35C36.1 11 37 11.9 37 13V17M37 31V35C37 36.1 36.1 37 35 37H31M17 37H13C11.9 37 11 36.1 11 35V31" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M17 20H31M17 25H27M17 30H24" stroke="#DDD6FE" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    /* 50. Compare Two PDFs */
    case "PdfCompare":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-cmp" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F43F5E" />
              <stop offset="100%" stopColor="#9F1239" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-cmp)" />
          <rect x="9" y="13" width="13" height="22" rx="3" fill="white" fillOpacity="0.85" />
          <rect x="26" y="13" width="13" height="22" rx="3" fill="white" />
          <path d="M12.5 20H18.5M12.5 25H16.5" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          <path d="M29.5 20H35.5M29.5 25H35.5M29.5 30H33.5" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    /* 45. Text Magic */
    case "TextMagic":
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ti-tm" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill="url(#ti-tm)" />
          <path d="M13 15H35M24 15V34" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="34" cy="31" r="3.5" fill="#FEF08A" />
        </svg>
      );
  }
}
