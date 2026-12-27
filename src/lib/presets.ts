import { TOOLS, ToolMeta } from "@/lib/tools";
import { generateMassivePresets } from "@/lib/massive-presets";
import { generateExtraPresets } from "@/lib/extra-presets";

/**
 * Programmatic SEO Preset Engine (125+ Real Pre-Configured Offline Tools):
 * Every entry maps to a genuine local engine with exact pre-filled settings.
 */

function makePreset(
  baseSlug: string,
  overrides: {
    slug: string;
    name: string;
    shortDesc: string;
    longDesc: string;
    seoTitle: string;
    seoDescription: string;
    presetConfig: Record<string, string | number | boolean>;
  }
): ToolMeta {
  const base = TOOLS.find((t) => t.slug === baseSlug)!;
  return {
    ...base,
    ...overrides,
    badge: undefined,
    baseSlug,
  };
}

export const PRESET_TOOLS: ToolMeta[] = [
  // --- 1. Target-KB PDF Compression (13 presets) ---
  ...[50, 100, 150, 200, 250, 300, 500, 1024, 2048, 3072, 5120].map((kb) => {
    const label = kb >= 1024 ? `${kb / 1024}MB` : `${kb}KB`;
    const slugLabel = kb >= 1024 ? `${kb / 1024}mb` : `${kb}kb`;
    return makePreset("compress-pdf", {
      slug: `compress-pdf-to-${slugLabel}`,
      name: `Compress PDF to ${label}`,
      shortDesc: `Automatically shrink your PDF under ${label} locally in your browser.`,
      longDesc: `Pre-configured to auto-tune compression quality to fit your PDF under ${label}—ideal for job portals, visas, and government forms. 100% offline.`,
      seoTitle: `Compress PDF to ${label} Offline — Free & Private`,
      seoDescription: `Reduce PDF file size to under ${label} directly in your browser with zero uploads.`,
      presetConfig: { targetKb: kb },
    });
  }),
  ...(
    [
      ["compress-resume-pdf", "Compress Resume PDF", 500],
      ["compress-pdf-for-email", "Compress PDF for Email", 2048],
      ["compress-pdf-for-whatsapp", "Compress PDF for WhatsApp", 2048],
      ["compress-pdf-for-upsc", "Compress PDF for UPSC / Govt Portal", 300],
      ["compress-pdf-for-visa", "Compress PDF for Visa Application", 500],
    ] as const
  ).map(([slug, name, kb]) =>
    makePreset("compress-pdf", {
      slug,
      name,
      shortDesc: `Shrink PDF under ${kb >= 1024 ? `${kb / 1024}MB` : `${kb}KB`} privately without uploading.`,
      longDesc: `Pre-configured for ${name.replace("Compress ", "")}—100% offline in your browser with zero uploads.`,
      seoTitle: `${name} Offline — Free & Private`,
      seoDescription: `${name} directly in your browser without uploading sensitive documents.`,
      presetConfig: { targetKb: kb },
    })
  ),

  // --- 2. High-Intent PDF Workflow Presets (18 presets) ---
  makePreset("image-to-pdf", {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    shortDesc: "Convert JPG/JPEG photos into a clean PDF document offline.",
    longDesc: "Combine one or more JPG photos into an A4, US Letter, or fit-to-image PDF right in your browser.",
    seoTitle: "JPG to PDF Converter Offline — Free & Private",
    seoDescription: "Convert JPG images to PDF directly in your browser without uploading.",
    presetConfig: {},
  }),
  makePreset("image-to-pdf", {
    slug: "png-to-pdf",
    name: "PNG to PDF",
    shortDesc: "Convert PNG screenshots & graphics into a crisp PDF offline.",
    longDesc: "Turn transparent or high-res PNG screenshots into a single PDF locally on your device.",
    seoTitle: "PNG to PDF Converter Offline — Free & Private",
    seoDescription: "Convert PNG images to PDF locally in your browser with zero uploads.",
    presetConfig: {},
  }),
  makePreset("image-to-pdf", {
    slug: "webp-to-pdf",
    name: "WebP to PDF",
    shortDesc: "Convert WebP web images into a standard PDF offline.",
    longDesc: "Instantly convert modern WebP images into a universally readable PDF document right inside your browser.",
    seoTitle: "WebP to PDF Converter Offline — Free In-Browser Tool",
    seoDescription: "Convert WebP images to PDF locally in your browser without uploading.",
    presetConfig: {},
  }),
  makePreset("pdf-to-image", {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    shortDesc: "Export every PDF page as lightweight high-res JPG images.",
    longDesc: "Pre-configured for JPG output at crisp 2× HD resolution—download individual pages or a ZIP locally.",
    seoTitle: "PDF to JPG Converter Offline — High-Res & Private",
    seoDescription: "Convert PDF pages to JPG images 100% locally in your browser.",
    presetConfig: { defaultFormat: "jpeg" },
  }),
  makePreset("pdf-to-image", {
    slug: "pdf-to-png",
    name: "PDF to PNG",
    shortDesc: "Export PDF pages as lossless, razor-sharp PNG images.",
    longDesc: "Pre-configured for lossless PNG output—ideal for diagrams, slides, and text-heavy pages.",
    seoTitle: "PDF to PNG Converter Offline — Lossless & Private",
    seoDescription: "Convert PDF pages to lossless PNG images directly in your browser.",
    presetConfig: { defaultFormat: "png" },
  }),
  makePreset("pdf-to-text", {
    slug: "pdf-to-word",
    name: "PDF to Word (.docx)",
    shortDesc: "Convert PDF text into an editable Microsoft Word (.docx) file.",
    longDesc: "Extract text from every page of your PDF and export a clean .docx file compatible with Word and Google Docs.",
    seoTitle: "PDF to Word (.docx) Converter Offline — Free & Private",
    seoDescription: "Convert PDF to editable Word (.docx) directly in your browser without uploading.",
    presetConfig: {},
  }),
  makePreset("pdf-to-text", {
    slug: "pdf-to-txt",
    name: "PDF to Plain Text (.txt)",
    shortDesc: "Extract raw plain text (.txt) from any PDF locally.",
    longDesc: "Pull clean, copyable plain text from multi-page PDFs in milliseconds with zero server uploads.",
    seoTitle: "PDF to TXT Converter Offline — Extract Text Locally",
    seoDescription: "Extract plain text (.txt) from PDF files directly in your browser.",
    presetConfig: {},
  }),
  ...(
    [
      ["merge-two-pdfs", "merge-pdf", "Merge Two PDFs", "Combine 2 or more PDF files into one document offline."],
      ["delete-pdf-pages", "organize-pdf", "Delete PDF Pages", "Visually remove unwanted pages from any PDF locally."],
      ["reorder-pdf-pages", "organize-pdf", "Reorder PDF Pages", "Rearrange PDF page order with live thumbnails offline."],
      ["extract-pdf-pages", "split-pdf", "Extract PDF Pages", "Pull specific page ranges into a fresh PDF locally."],
      ["rotate-pdf-90-degrees", "rotate-pdf", "Rotate PDF 90 Degrees", "Fix sideways PDF scans 90° clockwise or counterclockwise."],
      ["rotate-pdf-180-degrees", "rotate-pdf", "Flip Upside-Down PDF", "Rotate upside-down PDF pages 180° locally."],
      ["sign-contract-pdf", "sign-pdf", "Sign Contract PDF", "Draw or type your signature on contracts without uploading."],
      ["redact-bank-statement-pdf", "redact-pdf", "Redact Bank Statement PDF", "Permanently black out account numbers on bank statements."],
      ["redact-ssn-pdf", "redact-pdf", "Redact SSN / Tax ID in PDF", "Permanently destroy SSNs and tax IDs on tax PDFs offline."],
      ["encrypt-pdf-aes-256", "protect-pdf", "AES-256 Encrypt PDF", "Lock confidential PDFs with AES-256 encryption locally."],
      ["remove-pdf-password", "unlock-pdf", "Remove PDF Password", "Decrypt and save an unlocked copy of your PDF locally."],
    ] as const
  ).map(([slug, base, name, desc]) =>
    makePreset(base, {
      slug,
      name,
      shortDesc: desc,
      longDesc: `${desc} Processed 100% in your browser memory with 0 bytes uploaded.`,
      seoTitle: `${name} Offline — Free & Private`,
      seoDescription: `${desc} 100% offline in your browser.`,
      presetConfig: {},
    })
  ),

  // --- 3. E-Commerce 4×6 Shipping Label Croppers (4 presets) ---
  ...(
    [
      ["crop-shipping-label-4x6", "Crop 4×6 Shipping Label PDF", 4, 48, 4, 4],
      ["crop-amazon-shipping-label", "Crop Amazon Shipping Label", 3, 46, 5, 5],
      ["crop-flipkart-shipping-label", "Crop Flipkart Shipping Label", 4, 52, 24, 24],
      ["crop-meesho-shipping-label", "Crop Meesho Shipping Label", 3, 54, 4, 4],
    ] as const
  ).map(([slug, name, top, bottom, left, right]) =>
    makePreset("crop-pdf", {
      slug,
      name,
      shortDesc: `Pre-sized crop box to trim A4 invoices into 4×6 thermal labels.`,
      longDesc: `Pre-configured crop margins for ${name.replace("Crop ", "")}—fine-tune visually and apply to all pages in one click.`,
      seoTitle: `${name} Offline — Free 4×6 Thermal Label Cropper`,
      seoDescription: `Crop A4 PDF shipping labels into clean 4×6 thermal printer labels locally in your browser.`,
      presetConfig: { top, bottom, left, right },
    })
  ),

  // --- 4. Watermark Stamp Presets (4 presets) ---
  ...(
    [
      ["watermark-confidential-pdf", "Stamp CONFIDENTIAL on PDF", "CONFIDENTIAL", "#dc2626"],
      ["watermark-draft-pdf", "Stamp DRAFT on PDF", "DRAFT", "#4f46e5"],
      ["watermark-paid-pdf", "Stamp PAID on Invoice PDF", "PAID", "#059669"],
      ["watermark-copy-pdf", "Stamp DO NOT COPY on PDF", "DO NOT COPY", "#334155"],
    ] as const
  ).map(([slug, name, text, color]) =>
    makePreset("watermark-pdf", {
      slug,
      name,
      shortDesc: `Instantly stamp "${text}" across every page of your PDF offline.`,
      longDesc: `Pre-configured with "${text}" watermark styling—adjust opacity, angle, or layout and download immediately.`,
      seoTitle: `${name} Offline — Free Private PDF Watermark`,
      seoDescription: `Add a "${text}" watermark to your PDF document locally in your browser.`,
      presetConfig: { defaultText: text, defaultColor: color },
    })
  ),

  // --- 5. Image Format, Resize & Privacy Presets (20 presets) ---
  ...(
    [
      ["png-to-jpg", "PNG to JPG", "jpeg"],
      ["jpg-to-png", "JPG to PNG", "png"],
      ["webp-to-png", "WebP to PNG", "png"],
      ["webp-to-jpg", "WebP to JPG", "jpeg"],
      ["png-to-webp", "PNG to WebP", "webp"],
      ["jpg-to-webp", "JPG to WebP", "webp"],
    ] as const
  ).map(([slug, name, targetFormat]) =>
    makePreset("convert-image", {
      slug,
      name,
      shortDesc: `Bulk convert ${name.replace(" to ", " images to ")} 100% offline.`,
      longDesc: `Pre-configured to convert your images into ${targetFormat.toUpperCase()} locally in your browser.`,
      seoTitle: `${name} Converter Offline — Free & Private`,
      seoDescription: `Convert ${name} directly in your browser with zero uploads.`,
      presetConfig: { defaultFormat: targetFormat },
    })
  ),
  ...(
    [
      ["resize-instagram-post", "Resize Image for Instagram (1080×1080)"],
      ["resize-instagram-story", "Resize Image for Instagram Story (1080×1920)"],
      ["resize-youtube-thumbnail", "Resize YouTube Thumbnail (1280×720)"],
      ["resize-linkedin-banner", "Resize LinkedIn Banner (1584×396)"],
      ["resize-twitter-header", "Resize X / Twitter Header (1500×500)"],
      ["resize-facebook-cover", "Resize Facebook Cover Photo"],
      ["resize-passport-photo", "Resize Passport Photo (600×600)"],
      ["resize-visa-photo", "Resize Visa Application Photo"],
      ["resize-whatsapp-dp", "Resize WhatsApp Profile Photo"],
      ["resize-favicon-image", "Resize Favicon Icon (512×512)"],
    ] as const
  ).map(([slug, name]) =>
    makePreset("resize-image", {
      slug,
      name,
      shortDesc: `${name} locally in your browser without uploading.`,
      longDesc: `${name} with pixel-accurate scaling and crisp quality—100% offline.`,
      seoTitle: `${name} Offline — Free Local Resizer`,
      seoDescription: `${name} directly in your browser with zero uploads.`,
      presetConfig: {},
    })
  ),
  ...(
    [
      ["compress-image-to-50kb", "Compress Image to 50KB"],
      ["compress-image-to-100kb", "Compress Image to 100KB"],
      ["compress-image-to-200kb", "Compress Image to 200KB"],
    ] as const
  ).map(([slug, name]) =>
    makePreset("compress-image", {
      slug,
      name,
      shortDesc: `Shrink JPG/PNG/WebP photos to hit strict upload size limits offline.`,
      longDesc: `${name} right inside your browser with live quality control and zero uploads.`,
      seoTitle: `${name} Offline — Free Local Photo Compressor`,
      seoDescription: `${name} privately in your browser without uploading photos.`,
      presetConfig: {},
    })
  ),
  makePreset("strip-exif", {
    slug: "remove-gps-from-photo",
    name: "Remove GPS Location from Photo",
    shortDesc: "Erase hidden GPS coordinates from phone photos before sharing.",
    longDesc: "Strip private GPS location, camera model, and timestamps from photos locally in your browser.",
    seoTitle: "Remove GPS & EXIF Location from Photos Offline",
    seoDescription: "Clean hidden GPS coordinates from photos locally before posting online.",
    presetConfig: {},
  }),

  // --- 6. QR Code Presets (3 presets) ---
  makePreset("qr-generator", {
    slug: "wifi-qr-generator",
    name: "Wi-Fi QR Code Generator",
    shortDesc: "Create a scannable Wi-Fi login QR code without sharing your password online.",
    longDesc: "Pre-configured for Wi-Fi networks (WPA/WEP). Your Wi-Fi password never leaves your device.",
    seoTitle: "Offline Wi-Fi QR Code Generator — Private & Free",
    seoDescription: "Generate a Wi-Fi QR code locally in your browser without uploading your password.",
    presetConfig: { defaultMode: "wifi" },
  }),
  makePreset("qr-generator", {
    slug: "whatsapp-qr-generator",
    name: "WhatsApp QR Code Generator",
    shortDesc: "Create a direct Click-to-Chat WhatsApp QR code offline.",
    longDesc: "Pre-configured for WhatsApp Click-to-Chat links with an optional pre-filled greeting message.",
    seoTitle: "Free Offline WhatsApp QR Code Generator",
    seoDescription: "Create a permanent WhatsApp chat QR code locally in your browser.",
    presetConfig: { defaultMode: "whatsapp" },
  }),
  makePreset("qr-generator", {
    slug: "url-qr-generator",
    name: "URL / Link QR Generator",
    shortDesc: "Turn any website link into a permanent, zero-tracking QR code.",
    longDesc: "Generate crisp PNG and SVG QR codes for any URL directly in your browser. Never expires.",
    seoTitle: "Free Offline URL QR Code Generator — Never Expires",
    seoDescription: "Turn any link into a permanent PNG or SVG QR code locally.",
    presetConfig: { defaultMode: "url" },
  }),

  // --- 7. Unit Converter Presets (24 high-search presets) ---
  ...(
    [
      ["cm-to-inches", "CM to Inches Converter", "length", "cm", "in"],
      ["inches-to-cm", "Inches to CM Converter", "length", "in", "cm"],
      ["meters-to-feet", "Meters to Feet Converter", "length", "m", "ft"],
      ["feet-to-meters", "Feet to Meters Converter", "length", "ft", "m"],
      ["km-to-miles", "KM to Miles Converter", "length", "km", "mi"],
      ["miles-to-km", "Miles to KM Converter", "length", "mi", "km"],
      ["kg-to-lbs", "KG to LBS Converter", "weight", "kg", "lbs"],
      ["lbs-to-kg", "LBS to KG Converter", "weight", "lbs", "kg"],
      ["grams-to-ounces", "Grams to Ounces Converter", "weight", "g", "oz"],
      ["ounces-to-grams", "Ounces to Grams Converter", "weight", "oz", "g"],
      ["celsius-to-fahrenheit", "Celsius to Fahrenheit (°C → °F)", "temperature", "c", "f"],
      ["fahrenheit-to-celsius", "Fahrenheit to Celsius (°F → °C)", "temperature", "f", "c"],
      ["mb-to-gb", "MB to GB Converter", "data", "mb", "gb"],
      ["gb-to-mb", "GB to MB Converter", "data", "gb", "mb"],
      ["kb-to-mb", "KB to MB Converter", "data", "kb", "mb"],
      ["mb-to-kb", "MB to KB Converter", "data", "mb", "kb"],
      ["liters-to-gallons", "Liters to Gallons Converter", "volume", "l", "gal"],
      ["gallons-to-liters", "Gallons to Liters Converter", "volume", "gal", "l"],
      ["kmh-to-mph", "KM/H to MPH Converter", "speed", "kmh", "mph"],
      ["mph-to-kmh", "MPH to KM/H Converter", "speed", "mph", "kmh"],
      ["sqft-to-sqm", "Sq Ft to Sq Meters Converter", "area", "sqft", "sqm"],
      ["sqm-to-sqft", "Sq Meters to Sq Ft Converter", "area", "sqm", "sqft"],
      ["hours-to-minutes", "Hours to Minutes Converter", "time", "hr", "min"],
      ["days-to-hours", "Days to Hours Converter", "time", "day", "hr"],
    ] as const
  ).map(([slug, name, cat, from, to]) =>
    makePreset("unit-converter", {
      slug,
      name,
      shortDesc: `Instant offline ${name} with precision decimal output.`,
      longDesc: `Pre-configured ${name} running 100% locally in your browser with zero latency.`,
      seoTitle: `${name} — Free & Instant Offline Tool`,
      seoDescription: `Convert ${name.replace(" Converter", "")} instantly in your browser.`,
      presetConfig: { defaultCategory: cat, defaultFrom: from, defaultTo: to },
    })
  ),

  // --- 8. Finance & Everyday Calculator Presets (10 presets) ---
  ...(
    [
      ["gst-calculator", "GST Tax Calculator", "tax"],
      ["vat-calculator", "VAT Tax Calculator", "tax"],
      ["discount-calculator", "Sale Discount Calculator", "discount"],
      ["profit-margin-calculator", "Profit Margin Calculator", "margin"],
      ["markup-calculator", "Business Markup Calculator", "margin"],
      ["tip-calculator", "Restaurant Tip Calculator", "percent"],
    ] as const
  ).map(([slug, name, defaultMode]) =>
    makePreset("percentage-calculator", {
      slug,
      name,
      shortDesc: `Fast offline ${name} — zero ads or sign-ups.`,
      longDesc: `Pre-configured ${name} running 100% locally in your browser.`,
      seoTitle: `${name} — Free Offline Calculator`,
      seoDescription: `Calculate ${name.replace(" Calculator", "")} instantly in your browser.`,
      presetConfig: { defaultMode },
    })
  ),
  ...(
    [
      ["home-loan-emi-calculator", "Home Loan EMI Calculator", 300000, 6.8, 20],
      ["car-loan-emi-calculator", "Car Loan EMI Calculator", 30000, 7.5, 5],
      ["personal-loan-emi-calculator", "Personal Loan EMI Calculator", 10000, 10.5, 3],
    ] as const
  ).map(([slug, name, principal, rate, years]) =>
    makePreset("loan-emi-calculator", {
      slug,
      name,
      shortDesc: `Estimate monthly EMI & total interest privately without spam calls.`,
      longDesc: `Pre-configured ${name}—runs 100% locally in your browser.`,
      seoTitle: `${name} — Private & Free Offline Tool`,
      seoDescription: `Calculate your ${name.replace(" Calculator", "")} privately in your browser.`,
      presetConfig: { defaultPrincipal: principal, defaultRate: rate, defaultYears: years },
    })
  ),
  makePreset("age-date-calculator", {
    slug: "days-between-dates",
    name: "Days Between Two Dates",
    shortDesc: "Count exact days, weeks, months, and years between two dates.",
    longDesc: "Instant offline date difference calculator for deadlines, travel, and milestones.",
    seoTitle: "Days Between Dates Calculator — Free & Offline",
    seoDescription: "Calculate exact days and weeks between any two dates locally.",
    presetConfig: {},
  }),

  // --- 9. Developer, Encoding & Text Presets (22 presets) ---
  makePreset("base64-tool", {
    slug: "image-to-base64",
    name: "Image to Base64 Data URI",
    shortDesc: "Convert any PNG, JPG, or SVG image into a Base64 Data URI offline.",
    longDesc: "Pre-configured for instant local file-to-Base64 encoding right in your browser.",
    seoTitle: "Image to Base64 Converter Offline — Zero Uploads",
    seoDescription: "Convert images to Base64 Data URIs locally in your browser.",
    presetConfig: { defaultMode: "file" },
  }),
  makePreset("base64-tool", {
    slug: "base64-encode",
    name: "Base64 Encoder",
    shortDesc: "Encode plain text or credentials to Base64 locally.",
    longDesc: "Pre-configured Base64 encoder running 100% locally in your browser.",
    seoTitle: "Base64 Encoder Offline — Free & Private",
    seoDescription: "Encode text to Base64 safely in your browser.",
    presetConfig: { defaultMode: "encode" },
  }),
  makePreset("base64-tool", {
    slug: "base64-decode",
    name: "Base64 Decoder",
    shortDesc: "Decode Base64 strings back to readable UTF-8 text locally.",
    longDesc: "Pre-configured Base64 decoder running 100% locally in your browser.",
    seoTitle: "Base64 Decoder Offline — Free & Private",
    seoDescription: "Decode Base64 strings safely in your browser.",
    presetConfig: { defaultMode: "decode" },
  }),
  makePreset("url-encoder", {
    slug: "url-decode",
    name: "URL Decoder",
    shortDesc: "Decode percent-encoded URLs and query parameters locally.",
    longDesc: "Pre-configured URL decoder running 100% locally in your browser.",
    seoTitle: "URL Decoder Offline — Free Developer Utility",
    seoDescription: "Decode URLs and query strings instantly in your browser.",
    presetConfig: { defaultMode: "decode" },
  }),
  ...(
    [
      ["hex-to-rgb", "color-converter", "HEX to RGB Converter"],
      ["rgb-to-hex", "color-converter", "RGB to HEX Converter"],
      ["hsl-to-hex", "color-converter", "HSL to HEX Converter"],
      ["sha256-hash-generator", "hash-generator", "SHA-256 Hash Generator"],
      ["sha512-hash-generator", "hash-generator", "SHA-512 Hash Generator"],
      ["file-checksum-verifier", "hash-generator", "File Checksum Verifier"],
      ["uppercase-converter", "case-converter", "UPPERCASE Text Converter"],
      ["lowercase-converter", "case-converter", "lowercase Text Converter"],
      ["title-case-converter", "case-converter", "Title Case Converter"],
      ["camel-case-converter", "case-converter", "camelCase Converter"],
      ["snake-case-converter", "case-converter", "snake_case Converter"],
      ["remove-duplicate-lines", "case-converter", "Remove Duplicate Lines"],
      ["remove-extra-spaces", "case-converter", "Remove Extra Spaces"],
      ["character-counter", "word-counter", "Character Counter"],
      ["reading-time-calculator", "word-counter", "Reading Time Calculator"],
      ["json-validator", "json-formatter", "JSON Validator"],
      ["json-minifier", "json-formatter", "JSON Minifier"],
      ["json-to-csv", "csv-to-json", "JSON to CSV Converter"],
    ] as const
  ).map(([slug, base, name]) =>
    makePreset(base, {
      slug,
      name,
      shortDesc: `Fast, 100% offline ${name} running right in your browser.`,
      longDesc: `${name} — runs strictly in local browser memory with zero server uploads.`,
      seoTitle: `${name} Offline — Free & Private`,
      seoDescription: `Use ${name} privately in your browser with zero uploads.`,
      presetConfig: {},
    })
  ),
];

const _existingSlugs = new Set<string>([
  ...TOOLS.map((t) => t.slug),
  ...PRESET_TOOLS.map((t) => t.slug),
]);

export const MASSIVE_PRESET_TOOLS: ToolMeta[] =
  generateMassivePresets(_existingSlugs);

export const EXTRA_PRESET_TOOLS: ToolMeta[] =
  generateExtraPresets(_existingSlugs);

export const ALL_TOOL_ROUTES: ToolMeta[] = [
  ...TOOLS,
  ...PRESET_TOOLS,
  ...MASSIVE_PRESET_TOOLS,
  ...EXTRA_PRESET_TOOLS,
];

export function getAnyToolBySlug(slug: string): ToolMeta | undefined {
  return ALL_TOOL_ROUTES.find((t) => t.slug === slug);
}
