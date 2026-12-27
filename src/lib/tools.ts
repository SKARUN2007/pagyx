export type ToolCategory =
  | "organize"
  | "convert"
  | "edit"
  | "security"
  | "images"
  | "qr-security"
  | "text-data"
  | "calculators"
  | "dev-tools";

export interface ToolFaq {
  q: string;
  a: string;
}

export type ToolIconName =
  | "Combine"
  | "Scissors"
  | "Minimize2"
  | "RotateCw"
  | "LayoutGrid"
  | "Crop"
  | "Image"
  | "FileImage"
  | "FileText"
  | "Stamp"
  | "Hash"
  | "PenTool"
  | "EyeOff"
  | "Lock"
  | "Unlock"
  | "ImgCompress"
  | "ImgConvert"
  | "ImgResize"
  | "ImgExif"
  | "QrCode"
  | "KeyPass"
  | "FileHash"
  | "UuidGen"
  | "WordCount"
  | "CaseClean"
  | "JsonFmt"
  | "CsvJson"
  | "UnitConv"
  | "PercentCalc"
  | "AgeDate"
  | "BmiCalc"
  | "LoanEmi"
  | "ColorPick"
  | "Base64"
  | "UrlEnc"
  | "JwtDec"
  | "MdHtml"
  | "TextDiff"
  | "RegexTest"
  | "NumBase"
  | "ClockTz"
  | "FinChart"
  | "HealthPulse"
  | "MathSigma"
  | "TextMagic"
  | "EditPdf"
  | "PdfExcel"
  | "PassportId"
  | "OcrScan"
  | "PdfCompare";

export interface ToolMeta {
  slug: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  category: ToolCategory;
  badge?: string;
  icon: ToolIconName;
  accent: string;
  bgTint: string;
  seoTitle: string;
  seoDescription: string;
  faqs: ToolFaq[];
  /** Optional preset configuration for programmatic SEO pages */
  baseSlug?: string;
  presetConfig?: Record<string, string | number | boolean>;
}

export const TOOL_CATEGORIES: { id: "all" | ToolCategory; label: string }[] = [
  { id: "all", label: "All Tools" },
  { id: "organize", label: "PDF Organize" },
  { id: "convert", label: "PDF Convert" },
  { id: "edit", label: "PDF Edit & Sign" },
  { id: "security", label: "PDF Security" },
  { id: "images", label: "Image Suite" },
  { id: "qr-security", label: "QR & Security" },
  { id: "text-data", label: "Text & Data" },
  { id: "calculators", label: "Calculators" },
  { id: "dev-tools", label: "Dev Tools" },
];

export const TOOLS: ToolMeta[] = [
  // --- PDF ORGANIZE ---
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    shortDesc: "Combine multiple PDFs into one document in any order.",
    longDesc:
      "Select multiple PDF files, reorder them effortlessly, and merge them into a single clean PDF—processed 100% locally on your device.",
    category: "organize",
    icon: "Combine",
    accent: "text-indigo-600",
    bgTint: "bg-indigo-50 border-indigo-200/80",
    seoTitle: "Merge PDF Offline — Free & Private In-Browser PDF Merger",
    seoDescription:
      "Combine multiple PDF files into one document directly in your browser without uploading anything to a server.",
    faqs: [
      {
        q: "Are my PDFs uploaded to a server when merging?",
        a: "Never. Pagyx merges your documents directly inside your browser memory. Even if you disconnect your internet, it still works.",
      },
      {
        q: "Is there a file count or size limit?",
        a: "There are no artificial server limits. It only depends on your device's available memory.",
      },
    ],
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    shortDesc: "Extract specific page ranges or burst every page into separate PDFs.",
    longDesc:
      "Extract exact pages (like 1-3, 5, 8-10) into a new PDF or split every single page into individual PDF files bundled in a ZIP.",
    category: "organize",
    icon: "Scissors",
    accent: "text-orange-600",
    bgTint: "bg-orange-50 border-orange-200/80",
    seoTitle: "Split PDF Offline — Extract PDF Pages Privately",
    seoDescription:
      "Split a PDF into individual pages or extract custom page ranges 100% locally in your browser with zero uploads.",
    faqs: [
      {
        q: "Can I extract non-consecutive pages?",
        a: "Yes. Enter ranges like 1-3, 5, 9-12 and we will build a clean PDF containing just those pages.",
      },
      {
        q: "How do I get every page as a separate PDF?",
        a: "Choose the 'Split every page (ZIP)' mode to download a single ZIP archive containing each page.",
      },
    ],
  },
  {
    slug: "organize-pdf",
    name: "Organize & Delete Pages",
    shortDesc: "Visually reorder, duplicate, or delete PDF pages in seconds.",
    longDesc:
      "Preview every page thumbnail, move pages left or right, remove unwanted pages, or duplicate key pages—all locally in your browser.",
    category: "organize",
    icon: "LayoutGrid",
    accent: "text-cyan-600",
    bgTint: "bg-cyan-50 border-cyan-200/80",
    seoTitle: "Organize, Reorder & Delete PDF Pages Offline",
    seoDescription:
      "Visually rearrange, duplicate, or delete pages from any PDF directly in your browser with zero uploads.",
    faqs: [
      {
        q: "Does deleting pages reduce the PDF file size?",
        a: "Yes. Only the pages you keep are copied into the new PDF document, making it cleaner and smaller.",
      },
    ],
  },
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    shortDesc: "Shrink PDF file size or hit an exact target KB for portals.",
    longDesc:
      "Reduce PDF file size using lossless optimization, balanced/maximum compression, or automatic target-KB mode—right inside your browser.",
    category: "organize",
    icon: "Minimize2",
    accent: "text-emerald-600",
    bgTint: "bg-emerald-50 border-emerald-200/80",
    seoTitle: "Compress PDF Locally — Reduce PDF Size Without Uploading",
    seoDescription:
      "Shrink PDF file size for email or upload limits 100% offline in your browser. Perfect for resumes, bank statements, and contracts.",
    faqs: [
      {
        q: "What is the difference between Lossless and Maximum Shrink?",
        a: "Lossless optimizes internal PDF streams while keeping crisp selectable text. Balanced and Maximum Shrink re-encode pages as optimized JPEG images for maximum size reduction.",
      },
    ],
  },
  {
    slug: "rotate-pdf",
    name: "Rotate PDF",
    shortDesc: "Rotate individual pages or the entire document 90°, 180°, or 270°.",
    longDesc:
      "Preview every page thumbnail, fix sideways or upside-down scans individually or all at once, and save your corrected PDF.",
    category: "organize",
    icon: "RotateCw",
    accent: "text-sky-600",
    bgTint: "bg-sky-50 border-sky-200/80",
    seoTitle: "Rotate PDF Pages Offline — Free Visual PDF Rotator",
    seoDescription:
      "Fix sideways or upside-down PDF pages with live thumbnails right in your browser. Zero uploads.",
    faqs: [
      {
        q: "Can I rotate just one page instead of the whole file?",
        a: "Yes! Click the rotate button on any individual page thumbnail, or use the bulk buttons to rotate every page at once.",
      },
    ],
  },
  {
    slug: "crop-pdf",
    name: "Crop PDF",
    shortDesc: "Trim margins, headers, or shipping labels with a live crop box.",
    longDesc:
      "Preview your PDF page, adjust top, bottom, left, and right crop margins visually, and apply to all pages or just the current page.",
    category: "organize",
    icon: "Crop",
    accent: "text-lime-700",
    bgTint: "bg-lime-50 border-lime-200/80",
    seoTitle: "Crop PDF Margins Offline — Visual In-Browser PDF Cropper",
    seoDescription:
      "Trim white margins, headers, footers, or 4×6 shipping labels from PDF pages directly in your browser without uploading.",
    faqs: [
      {
        q: "Does cropping reduce image quality?",
        a: "No! Pagyx updates the PDF's native CropBox and MediaBox coordinates losslessly without re-encoding text or vectors.",
      },
    ],
  },

  // --- PDF CONVERT ---
  {
    slug: "pdf-to-text",
    name: "PDF to Word / Text",
    shortDesc: "Extract PDF text into an editable Word (.docx) or plain .txt file.",
    longDesc:
      "Extract clean, structured text from every page of your PDF directly in your browser—copy it instantly or export as Word (.docx) or .txt.",
    category: "convert",
    icon: "FileText",
    accent: "text-blue-600",
    bgTint: "bg-blue-50 border-blue-200/80",
    seoTitle: "PDF to Word (.docx) & Text Converter — 100% Offline",
    seoDescription:
      "Convert PDF documents into editable Word (.docx) or plain text (.txt) files locally in your browser with zero uploads.",
    faqs: [
      {
        q: "Does the exported .docx file open in Microsoft Word and Google Docs?",
        a: "Yes. Pagyx generates a standard OpenXML (.docx) document locally in your browser that opens cleanly in Word, Google Docs, and LibreOffice.",
      },
    ],
  },
  {
    slug: "pdf-to-image",
    name: "PDF to JPG / PNG",
    shortDesc: "Convert PDF pages into crisp high-resolution JPG or PNG images.",
    longDesc:
      "Render every page of your PDF into high-DPI PNG or lightweight JPG images and download them individually or as a ZIP.",
    category: "convert",
    icon: "Image",
    accent: "text-amber-600",
    bgTint: "bg-amber-50 border-amber-200/80",
    seoTitle: "PDF to JPG & PNG Converter — 100% In-Browser",
    seoDescription:
      "Convert PDF pages to high-resolution JPG or PNG images locally in your browser with zero uploads.",
    faqs: [
      {
        q: "Which format should I choose, JPG or PNG?",
        a: "Choose PNG for crisp text, diagrams, and screenshots. Choose JPG for smaller file sizes and photo-heavy documents.",
      },
    ],
  },
  {
    slug: "image-to-pdf",
    name: "JPG / PNG to PDF",
    shortDesc: "Turn photos, receipts, and screenshots into a single PDF.",
    longDesc:
      "Upload JPG, PNG, or WebP images, arrange their order, pick A4, US Letter, or fit-to-image sizing, and export a polished PDF.",
    category: "convert",
    icon: "FileImage",
    accent: "text-violet-600",
    bgTint: "bg-violet-50 border-violet-200/80",
    seoTitle: "JPG & PNG to PDF Converter — Free Offline Image to PDF",
    seoDescription:
      "Combine JPG, PNG, and WebP images into a single PDF document directly in your browser without uploading.",
    faqs: [
      {
        q: "Can I mix PNG, JPG, and WebP images in one PDF?",
        a: "Yes. Any combination of JPG, PNG, and WebP images is automatically converted and placed cleanly on PDF pages.",
      },
    ],
  },

  // --- PDF EDIT & SIGN ---
  {
    slug: "watermark-pdf",
    name: "Watermark PDF",
    shortDesc: "Stamp custom text watermarks across every page.",
    longDesc:
      "Add CONFIDENTIAL, DRAFT, or your company name across your PDF with full control over opacity, color, angle, size, and layout.",
    category: "edit",
    icon: "Stamp",
    accent: "text-purple-600",
    bgTint: "bg-purple-50 border-purple-200/80",
    seoTitle: "Add Watermark to PDF Offline — Private PDF Watermarker",
    seoDescription:
      "Stamp custom diagonal or tiled text watermarks onto PDF pages 100% locally in your browser.",
    faqs: [
      {
        q: "Can I customize transparency and angle?",
        a: "Yes. Adjust opacity, rotation angle, font size, color, and single-center or tiled layout before downloading.",
      },
    ],
  },
  {
    slug: "page-numbers",
    name: "Add Page Numbers",
    shortDesc: "Insert clean page numbers in the header or footer.",
    longDesc:
      "Automatically stamp page numbers (e.g., 1, Page 1, or 1 / 10) at your preferred corner or center margin across the entire PDF.",
    category: "edit",
    icon: "Hash",
    accent: "text-teal-600",
    bgTint: "bg-teal-50 border-teal-200/80",
    seoTitle: "Add Page Numbers to PDF Offline — Free Local Tool",
    seoDescription:
      "Number your PDF pages in seconds with customizable position, format, starting number, and font size—100% offline.",
    faqs: [
      {
        q: "Can I skip the cover page?",
        a: "Yes! Toggle 'Skip cover page' so numbering starts cleanly on page 2.",
      },
    ],
  },
  {
    slug: "sign-pdf",
    name: "Sign PDF",
    shortDesc: "Draw or type your signature and place it on any page.",
    longDesc:
      "Create a crisp signature with your mouse, trackpad, or touch screen, preview it on the actual PDF page, click to position it, and download.",
    category: "edit",
    icon: "PenTool",
    accent: "text-indigo-600",
    bgTint: "bg-indigo-50 border-indigo-200/80",
    seoTitle: "Sign PDF Offline — Free Private Electronic Signature Tool",
    seoDescription:
      "Draw or type your signature and stamp it onto any PDF contract or form 100% locally in your browser.",
    faqs: [
      {
        q: "Is my signature saved anywhere?",
        a: "No. Your signature exists only in your current browser tab and is discarded as soon as you close or refresh the page.",
      },
    ],
  },

  // --- PDF SECURITY ---
  {
    slug: "redact-pdf",
    name: "Redact PDF",
    shortDesc: "Permanently black out sensitive text, SSNs, or account numbers.",
    longDesc:
      "Draw solid black redaction boxes over private data on any page. Redacted pages are flattened into pixels so hidden text can never be copied or recovered.",
    category: "security",
    icon: "EyeOff",
    accent: "text-rose-600",
    bgTint: "bg-rose-50 border-rose-200/80",
    seoTitle: "Redact PDF Offline — Permanently Black Out Sensitive Info",
    seoDescription:
      "Permanently black out SSNs, bank details, addresses, and confidential text in PDFs 100% locally in your browser.",
    faqs: [
      {
        q: "Can someone copy or highlight the text underneath a redaction box?",
        a: "No! Unlike simple annotations, Pagyx permanently flattens every redacted page into an image with the black boxes burned in—the underlying text is completely destroyed.",
      },
    ],
  },
  {
    slug: "protect-pdf",
    name: "Protect PDF",
    shortDesc: "Encrypt your PDF with a strong AES-256 password locally.",
    longDesc:
      "Lock sensitive contracts, invoices, and personal documents with real AES-256 PDF encryption and optional print/copy restrictions.",
    category: "security",
    icon: "Lock",
    accent: "text-slate-800",
    bgTint: "bg-slate-100 border-slate-300/80",
    seoTitle: "Password Protect PDF Offline — Local AES-256 Encryption",
    seoDescription:
      "Encrypt PDF files with a strong AES-256 password directly in your browser. Neither your file nor your password ever leaves your device.",
    faqs: [
      {
        q: "What encryption strength is used?",
        a: "Pagyx encrypts your document using industry-standard AES-256 PDF encryption right inside your browser.",
      },
    ],
  },
  {
    slug: "unlock-pdf",
    name: "Unlock PDF",
    shortDesc: "Remove password protection from a PDF you have the password for.",
    longDesc:
      "Enter the current password of an encrypted PDF to save an unlocked, password-free copy—processed 100% on your device.",
    category: "security",
    icon: "Unlock",
    accent: "text-fuchsia-600",
    bgTint: "bg-fuchsia-50 border-fuchsia-200/80",
    seoTitle: "Unlock PDF Offline — Remove PDF Password Privately",
    seoDescription:
      "Remove password protection from your own PDFs directly in your browser without uploading sensitive files or passwords.",
    faqs: [
      {
        q: "Do I need the existing password to unlock a PDF?",
        a: "Yes. If the PDF requires an open password, enter it to decrypt and save a permanently unlocked copy locally.",
      },
    ],
  },

  // --- IMAGE SUITE (4 NEW) ---
  {
    slug: "compress-image",
    name: "Compress Image",
    shortDesc: "Shrink JPG, PNG & WebP photos up to 80% smaller offline.",
    longDesc:
      "Bulk-compress photos locally with a live quality slider and instant Before → After size savings. Zero uploads.",
    category: "images",
    badge: "New",
    icon: "ImgCompress",
    accent: "text-emerald-600",
    bgTint: "bg-emerald-50 border-emerald-200/80",
    seoTitle: "Compress Images Offline — Free Bulk JPG, PNG & WebP Compressor",
    seoDescription:
      "Reduce image file size in your browser without uploading photos to a server. Supports JPG, PNG, and WebP.",
    faqs: [
      {
        q: "Are my photos uploaded anywhere?",
        a: "No. All compression happens directly on your device using HTML5 Canvas.",
      },
    ],
  },
  {
    slug: "convert-image",
    name: "Image Converter",
    shortDesc: "Bulk convert PNG ↔ JPG ↔ WebP right inside your browser.",
    longDesc:
      "Drop one or many images, choose PNG, JPG, or WebP output, and download individually or as a ZIP archive—100% offline.",
    category: "images",
    badge: "New",
    icon: "ImgConvert",
    accent: "text-indigo-600",
    bgTint: "bg-indigo-50 border-indigo-200/80",
    seoTitle: "Image Converter Offline — Convert PNG, JPG & WebP Locally",
    seoDescription:
      "Convert images between PNG, JPG, and WebP formats directly in your browser with zero uploads.",
    faqs: [
      {
        q: "Can I convert multiple images at once?",
        a: "Yes! Drop a batch of images and download them all together in a single ZIP.",
      },
    ],
  },
  {
    slug: "resize-image",
    name: "Resize Image",
    shortDesc: "Resize photos by exact pixels or 1-click social/passport presets.",
    longDesc:
      "Scale images to custom dimensions with aspect-ratio lock or instant presets for Instagram, YouTube Thumbnails, LinkedIn, and Passport photos.",
    category: "images",
    badge: "New",
    icon: "ImgResize",
    accent: "text-sky-600",
    bgTint: "bg-sky-50 border-sky-200/80",
    seoTitle: "Resize Image Offline — Custom Dimensions & Social Presets",
    seoDescription:
      "Resize JPG, PNG, and WebP images to exact pixel dimensions or social media presets 100% locally.",
    faqs: [
      {
        q: "Can I keep the original aspect ratio?",
        a: "Yes, aspect-ratio lock is enabled by default so your photos never stretch or distort.",
      },
    ],
  },
  {
    slug: "strip-exif",
    name: "Strip Photo Metadata (EXIF)",
    shortDesc: "Remove hidden GPS location, camera model & timestamps from photos.",
    longDesc:
      "Clean private EXIF metadata (GPS coordinates, phone model, date taken) from your photos before sharing online—100% offline.",
    category: "images",
    badge: "New",
    icon: "ImgExif",
    accent: "text-rose-600",
    bgTint: "bg-rose-50 border-rose-200/80",
    seoTitle: "Remove EXIF & GPS Metadata from Photos Offline",
    seoDescription:
      "Strip hidden GPS coordinates, camera info, and EXIF metadata from photos locally before posting online.",
    faqs: [
      {
        q: "How does Pagyx remove EXIF metadata?",
        a: "It redraws the raw pixels onto a fresh browser canvas and exports a brand-new image file with zero EXIF, GPS, or camera tags.",
      },
    ],
  },

  // --- QR & SECURITY (4 NEW) ---
  {
    slug: "qr-generator",
    name: "QR Code Generator",
    shortDesc: "Create crisp PNG & SVG QR codes for URLs, Wi-Fi, and WhatsApp.",
    longDesc:
      "Generate high-resolution, zero-tracking QR codes for links, Wi-Fi login networks, WhatsApp chats, or plain text—100% offline.",
    category: "qr-security",
    badge: "New",
    icon: "QrCode",
    accent: "text-slate-800",
    bgTint: "bg-slate-100 border-slate-300/80",
    seoTitle: "Free Offline QR Code Generator — URL, Wi-Fi & WhatsApp QR",
    seoDescription:
      "Generate permanent, zero-tracking PNG and SVG QR codes locally in your browser. They never expire.",
    faqs: [
      {
        q: "Do Pagyx QR codes ever expire?",
        a: "Never! Because they encode your data directly with zero redirect servers, they work forever.",
      },
    ],
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    shortDesc: "Generate cryptographically secure passwords offline.",
    longDesc:
      "Create ultra-strong random passwords using your browser's Web Crypto API (`crypto.getRandomValues`) with live entropy strength.",
    category: "qr-security",
    badge: "New",
    icon: "KeyPass",
    accent: "text-emerald-700",
    bgTint: "bg-emerald-50 border-emerald-200/80",
    seoTitle: "Strong Offline Password Generator — Web Crypto API",
    seoDescription:
      "Generate cryptographically secure random passwords locally in your browser with zero logging.",
    faqs: [
      {
        q: "Are generated passwords ever sent or logged?",
        a: "Never. They are generated strictly in your browser memory using hardware-backed Web Crypto randomness.",
      },
    ],
  },
  {
    slug: "hash-generator",
    name: "SHA-256 / File Checksum",
    shortDesc: "Compute SHA-256, SHA-384 & SHA-512 hashes for text or any file.",
    longDesc:
      "Verify software downloads or hash strings locally using the native Web Crypto API—handles large files with zero uploads.",
    category: "qr-security",
    badge: "New",
    icon: "FileHash",
    accent: "text-indigo-700",
    bgTint: "bg-indigo-50 border-indigo-200/80",
    seoTitle: "SHA-256 & File Checksum Generator — 100% Offline",
    seoDescription:
      "Compute SHA-256, SHA-384, and SHA-512 cryptographic checksums for files and text locally in your browser.",
    faqs: [
      {
        q: "Can I verify a checksum against an expected hash?",
        a: "Yes! Paste an expected hash to instantly see a green Match or red Mismatch badge.",
      },
    ],
  },
  {
    slug: "uuid-generator",
    name: "Bulk UUID Generator",
    shortDesc: "Generate 1 to 100 cryptographically random UUID v4 IDs offline.",
    longDesc:
      "Instantly generate clean UUID v4 identifiers in bulk with uppercase/no-hyphen toggles and 1-click copy or .txt download.",
    category: "qr-security",
    badge: "New",
    icon: "UuidGen",
    accent: "text-violet-700",
    bgTint: "bg-violet-50 border-violet-200/80",
    seoTitle: "Bulk UUID v4 Generator Offline — Instant Copy & Export",
    seoDescription:
      "Generate up to 100 cryptographically random UUID v4 identifiers locally in your browser.",
    faqs: [
      {
        q: "Are these standard RFC 4122 UUID v4 values?",
        a: "Yes, generated directly via your browser's native crypto.randomUUID() API.",
      },
    ],
  },

  // --- TEXT & DATA (4 NEW) ---
  {
    slug: "word-counter",
    name: "Word & Character Counter",
    shortDesc: "Live word, character, sentence, reading time & keyword counter.",
    longDesc:
      "Analyze essays, resumes, blog posts, and social captions locally with instant reading time, speaking time, and top keyword frequency.",
    category: "text-data",
    badge: "New",
    icon: "WordCount",
    accent: "text-blue-600",
    bgTint: "bg-blue-50 border-blue-200/80",
    seoTitle: "Free Offline Word & Character Counter — Reading Time & Stats",
    seoDescription:
      "Count words, characters, sentences, paragraphs, and reading time privately in your browser.",
    faqs: [
      {
        q: "Is my text saved or sent to any server?",
        a: "Never. Everything is calculated live inside your browser tab.",
      },
    ],
  },
  {
    slug: "case-converter",
    name: "Text Case & Cleaner",
    shortDesc: "Convert UPPER, lower, Title, camelCase, snake_case & clean spaces.",
    longDesc:
      "Transform text capitalization, remove duplicate lines, trim extra whitespace, and copy cleaned text in one click.",
    category: "text-data",
    badge: "New",
    icon: "CaseClean",
    accent: "text-amber-600",
    bgTint: "bg-amber-50 border-amber-200/80",
    seoTitle: "Text Case Converter & Whitespace Cleaner — 100% Offline",
    seoDescription:
      "Convert text to uppercase, lowercase, Title Case, camelCase, snake_case, and remove duplicate lines locally.",
    faqs: [
      {
        q: "Can it remove blank lines and duplicate lines?",
        a: "Yes! Click 'Remove Duplicates' or 'Clean Spaces' to tidy messy lists immediately.",
      },
    ],
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter & Validator",
    shortDesc: "Pretty-print, minify, and validate JSON payloads offline.",
    longDesc:
      "Format ugly API responses, minify JSON, and catch syntax errors instantly—safe for private production tokens and data.",
    category: "text-data",
    badge: "New",
    icon: "JsonFmt",
    accent: "text-teal-700",
    bgTint: "bg-teal-50 border-teal-200/80",
    seoTitle: "JSON Formatter & Validator Offline — Safe for Private Data",
    seoDescription:
      "Beautify, minify, and validate JSON locally in your browser without leaking API keys or payloads.",
    faqs: [
      {
        q: "Why use an offline JSON formatter?",
        a: "Production JSON often contains customer data or API secrets—formatting it locally guarantees zero leaks.",
      },
    ],
  },
  {
    slug: "csv-to-json",
    name: "CSV ↔ JSON Converter",
    shortDesc: "Convert spreadsheets (CSV) to JSON and back in one click.",
    longDesc:
      "Paste or drop CSV or JSON data to convert bidirectionally inside your browser and download the result immediately.",
    category: "text-data",
    badge: "New",
    icon: "CsvJson",
    accent: "text-cyan-700",
    bgTint: "bg-cyan-50 border-cyan-200/80",
    seoTitle: "CSV to JSON & JSON to CSV Converter — 100% Offline",
    seoDescription:
      "Convert between CSV and JSON formats privately in your browser with zero uploads.",
    faqs: [
      {
        q: "Does it handle quoted commas inside CSV fields?",
        a: "Yes, our parser properly handles standard quoted CSV values.",
      },
    ],
  },

  // --- CALCULATORS & CONVERTERS (6 NEW) ---
  {
    slug: "unit-converter",
    name: "Unit Converter",
    shortDesc: "Convert length, weight, temperature, data (MB/GB), speed & area.",
    longDesc:
      "Instant offline unit conversions across 8 measurement categories including cm/inches, kg/lbs, Celsius/Fahrenheit, MB/GB, and miles/km.",
    category: "calculators",
    badge: "New",
    icon: "UnitConv",
    accent: "text-indigo-600",
    bgTint: "bg-indigo-50 border-indigo-200/80",
    seoTitle: "Free Offline Unit Converter — Length, Weight, Temp & Data",
    seoDescription:
      "Convert length, weight, temperature, data sizes, volume, speed, and area instantly in your browser.",
    faqs: [
      {
        q: "Does it work without internet?",
        a: "Yes! Every conversion formula runs locally in your browser with zero latency.",
      },
    ],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage, GST & Margin",
    shortDesc: "Calculate percentages, discounts, GST/VAT tax, and profit margins.",
    longDesc:
      "Four everyday finance calculators in one fast offline tool: Percentage, Sale Discount, GST/VAT Tax, and Business Profit Margin.",
    category: "calculators",
    badge: "New",
    icon: "PercentCalc",
    accent: "text-emerald-600",
    bgTint: "bg-emerald-50 border-emerald-200/80",
    seoTitle: "Percentage, Discount, GST & Profit Margin Calculator Offline",
    seoDescription:
      "Calculate percentages, sale discounts, GST/VAT tax, and profit margins privately in your browser.",
    faqs: [],
  },
  {
    slug: "age-date-calculator",
    name: "Age & Date Calculator",
    shortDesc: "Calculate exact age in years/months/days or days between dates.",
    longDesc:
      "Find exact age, total days, and total weeks between any two dates locally in milliseconds.",
    category: "calculators",
    badge: "New",
    icon: "AgeDate",
    accent: "text-sky-600",
    bgTint: "bg-sky-50 border-sky-200/80",
    seoTitle: "Age & Date Difference Calculator — Free & Offline",
    seoDescription:
      "Calculate exact age in years, months, and days or count days between any two dates locally.",
    faqs: [],
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    shortDesc: "Calculate Body Mass Index and healthy weight range privately.",
    longDesc:
      "Check your BMI and recommended healthy weight range strictly on your device—no health data is ever sent to a server.",
    category: "calculators",
    badge: "New",
    icon: "BmiCalc",
    accent: "text-teal-600",
    bgTint: "bg-teal-50 border-teal-200/80",
    seoTitle: "Private Offline BMI Calculator — Healthy Weight Range",
    seoDescription:
      "Calculate your Body Mass Index (BMI) and healthy weight range locally with zero tracking.",
    faqs: [],
  },
  {
    slug: "loan-emi-calculator",
    name: "Loan & EMI Calculator",
    shortDesc: "Compute monthly EMI, total interest, and total loan payout.",
    longDesc:
      "Plan home loans, car loans, or personal EMIs privately in your browser without entering your phone number or email.",
    category: "calculators",
    badge: "New",
    icon: "LoanEmi",
    accent: "text-violet-600",
    bgTint: "bg-violet-50 border-violet-200/80",
    seoTitle: "Loan & EMI Calculator Offline — No Sign-Up or Spam",
    seoDescription:
      "Calculate monthly loan EMI, total interest payable, and total payout privately in your browser.",
    faqs: [],
  },
  {
    slug: "color-converter",
    name: "Color Picker & Converter",
    shortDesc: "Pick colors and convert HEX ↔ RGB ↔ HSL with 1-click CSS copy.",
    longDesc:
      "Visual color picker and instant converter between HEX, RGB, and HSL formats for designers and developers.",
    category: "calculators",
    badge: "New",
    icon: "ColorPick",
    accent: "text-fuchsia-600",
    bgTint: "bg-fuchsia-50 border-fuchsia-200/80",
    seoTitle: "HEX, RGB & HSL Color Converter — Free Offline Picker",
    seoDescription:
      "Convert HEX to RGB and HSL colors with a visual picker directly in your browser.",
    faqs: [],
  },

  // --- DEVELOPER TOOLS (6 NEW) ---
  {
    slug: "base64-tool",
    name: "Base64 Encode & Decode",
    shortDesc: "Encode/decode Base64 text or convert any image/file to Data URI.",
    longDesc:
      "Convert plain text or drop any image/file to generate a Base64 string 100% locally in your browser.",
    category: "dev-tools",
    badge: "New",
    icon: "Base64",
    accent: "text-indigo-700",
    bgTint: "bg-indigo-50 border-indigo-200/80",
    seoTitle: "Base64 Encoder, Decoder & Image to Base64 — 100% Offline",
    seoDescription:
      "Encode and decode Base64 text or convert images to Base64 Data URIs locally in your browser.",
    faqs: [],
  },
  {
    slug: "url-encoder",
    name: "URL Encoder & Decoder",
    shortDesc: "Encode or decode query strings and URLs safely offline.",
    longDesc:
      "Instantly percent-encode or decode URLs and API query parameters right in your browser.",
    category: "dev-tools",
    badge: "New",
    icon: "UrlEnc",
    accent: "text-sky-700",
    bgTint: "bg-sky-50 border-sky-200/80",
    seoTitle: "URL Encoder & Decoder Offline — Free Developer Utility",
    seoDescription:
      "Encode and decode URLs and query parameters locally in your browser.",
    faqs: [],
  },
  {
    slug: "jwt-decoder",
    name: "JWT Token Decoder",
    shortDesc: "Inspect JWT headers & payloads locally without leaking tokens.",
    longDesc:
      "Safely decode and inspect JSON Web Tokens (JWT) inside your browser memory—never paste production auth tokens into cloud sites.",
    category: "dev-tools",
    badge: "New",
    icon: "JwtDec",
    accent: "text-rose-600",
    bgTint: "bg-rose-50 border-rose-200/80",
    seoTitle: "Offline JWT Decoder — Safely Inspect Auth Tokens Locally",
    seoDescription:
      "Decode JWT headers and payloads 100% locally in your browser without risking token leaks.",
    faqs: [],
  },
  {
    slug: "markdown-preview",
    name: "Markdown to HTML",
    shortDesc: "Convert Markdown into clean HTML code instantly offline.",
    longDesc:
      "Write Markdown with headings, bold, italics, code spans, and lists and copy clean HTML output in one click.",
    category: "dev-tools",
    badge: "New",
    icon: "MdHtml",
    accent: "text-slate-800",
    bgTint: "bg-slate-100 border-slate-300/80",
    seoTitle: "Markdown to HTML Converter — Free Offline Tool",
    seoDescription:
      "Convert Markdown text to clean HTML directly in your browser.",
    faqs: [],
  },
  {
    slug: "text-diff",
    name: "Text & Code Diff Checker",
    shortDesc: "Compare two texts or code blocks side-by-side offline.",
    longDesc:
      "Spot added, changed, and removed lines between two documents or configs without uploading proprietary code.",
    category: "dev-tools",
    badge: "New",
    icon: "TextDiff",
    accent: "text-amber-700",
    bgTint: "bg-amber-50 border-amber-200/80",
    seoTitle: "Offline Text & Code Diff Checker — Compare Locally",
    seoDescription:
      "Compare two text documents or code snippets line-by-line locally in your browser.",
    faqs: [],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester & Matcher",
    shortDesc: "Test regular expressions with flags and instant match pills.",
    longDesc:
      "Debug JavaScript regular expressions against sample text with live match highlighting—100% offline.",
    category: "dev-tools",
    badge: "New",
    icon: "RegexTest",
    accent: "text-emerald-700",
    bgTint: "bg-emerald-50 border-emerald-200/80",
    seoTitle: "Free Offline Regex Tester — Live JavaScript Pattern Matcher",
    seoDescription:
      "Test and debug regular expressions locally in your browser with instant match results.",
    faqs: [],
  },

  // --- 6 NEW VERSATILE ENGINES ---
  {
    slug: "number-base-converter",
    name: "Binary, Hex & Base Converter",
    shortDesc: "Convert Binary, Decimal, Hex, Octal & ASCII text offline.",
    longDesc:
      "Instant offline number base converter supporting Binary (Base 2), Decimal (Base 10), Hexadecimal (Base 16), Octal (Base 8), and Text-to-Binary.",
    category: "dev-tools",
    icon: "NumBase",
    accent: "text-indigo-600",
    bgTint: "bg-indigo-50 border-indigo-200/80",
    seoTitle: "Binary, Decimal, Hex & Octal Converter — Free Offline",
    seoDescription: "Convert between binary, decimal, hexadecimal, octal, and ASCII text locally.",
    faqs: [],
  },
  {
    slug: "timestamp-converter",
    name: "Unix Timestamp & Timezones",
    shortDesc: "Convert Unix epoch seconds to ISO/UTC and 10 world timezones.",
    longDesc:
      "Instantly convert Unix timestamps to human-readable dates across UTC, EST, PST, GMT, CET, IST, SGT, JST, and AEST locally.",
    category: "dev-tools",
    icon: "ClockTz",
    accent: "text-sky-600",
    bgTint: "bg-sky-50 border-sky-200/80",
    seoTitle: "Unix Epoch Timestamp & World Timezone Converter Offline",
    seoDescription: "Convert Unix epoch timestamps and compare world timezones locally in your browser.",
    faqs: [],
  },
  {
    slug: "finance-calculator",
    name: "SIP, Compound, ROI & Salary",
    shortDesc: "Calculate compound interest, monthly SIP, CAGR, ROI & hourly pay.",
    longDesc:
      "Four private financial calculators in one offline tool: Compound Interest, Monthly SIP, Investment ROI/CAGR, and Annual-to-Hourly Salary Breakdown.",
    category: "calculators",
    icon: "FinChart",
    accent: "text-emerald-600",
    bgTint: "bg-emerald-50 border-emerald-200/80",
    seoTitle: "Compound Interest, SIP, ROI, CAGR & Salary Calculator Offline",
    seoDescription: "Plan investments, compound interest, SIP returns, and salary breakdowns privately.",
    faqs: [],
  },
  {
    slug: "calorie-tdee-calculator",
    name: "Calorie (TDEE), BMR & Water",
    shortDesc: "Estimate daily calories, resting BMR, water & protein intake.",
    longDesc:
      "Private health & fitness calculator computing daily TDEE calories, Mifflin-St Jeor BMR, hydration, and protein targets locally.",
    category: "calculators",
    icon: "HealthPulse",
    accent: "text-rose-600",
    bgTint: "bg-rose-50 border-rose-200/80",
    seoTitle: "Calorie (TDEE), BMR, Water & Protein Calculator Offline",
    seoDescription: "Calculate daily calories, BMR, water intake, and protein targets privately.",
    faqs: [],
  },
  {
    slug: "math-stats-calculator",
    name: "Math, Stats & Aspect Ratio",
    shortDesc: "Compute Mean, Median, Sum, Aspect Ratios & Prime numbers.",
    longDesc:
      "Instant offline math toolkit for statistics (mean, median, sum), screen/image aspect ratios, and prime number checks.",
    category: "calculators",
    icon: "MathSigma",
    accent: "text-violet-600",
    bgTint: "bg-violet-50 border-violet-200/80",
    seoTitle: "Statistics, Aspect Ratio & Prime Number Calculator Offline",
    seoDescription: "Calculate mean, median, aspect ratios, and prime numbers locally.",
    faqs: [],
  },
  {
    slug: "text-studio",
    name: "Advanced Text Studio",
    shortDesc: "Slugify, reverse, sort lines, extract emails/URLs, Morse & ROT13.",
    longDesc:
      "All-in-one offline text transformer: URL slug generator, line sorter, email & URL extractor, Morse code, ROT13, and Lorem Ipsum.",
    category: "text-data",
    icon: "TextMagic",
    accent: "text-amber-600",
    bgTint: "bg-amber-50 border-amber-200/80",
    seoTitle: "Offline Text Studio — Slugify, Sort, Extract Emails & Morse",
    seoDescription: "Transform text, extract emails or URLs, sort lines, and generate slugs locally.",
    faqs: [],
  },
  {
    slug: "edit-pdf",
    name: "Edit & Fill PDF Forms",
    shortDesc: "Click anywhere on a PDF to add text, checkmarks (✓), highlights & white-out.",
    longDesc:
      "Annotate, fill forms, type text, place checkmarks, highlight lines, or white-out errors directly on any PDF page—100% locally in your browser.",
    category: "edit",
    icon: "EditPdf",
    accent: "text-indigo-600",
    bgTint: "bg-indigo-50 border-indigo-200/80",
    seoTitle: "Edit PDF Free Offline — Fill PDF Forms, Add Text & Highlight Locally",
    seoDescription:
      "Edit PDF files and fill forms directly in your browser without uploading. Add text, checkmarks, highlights, and white-out locally.",
    faqs: [
      {
        q: "Can I fill out confidential tax or HR forms safely?",
        a: "Yes. Every text entry, checkmark, and white-out box is rendered locally in browser memory—zero bytes ever leave your device.",
      },
    ],
  },
  {
    slug: "pdf-to-excel",
    name: "PDF to Excel / CSV",
    shortDesc: "Extract bank statements, invoices & PDF tables into Excel (.xls) or CSV.",
    longDesc:
      "Convert sensitive bank statements, financial reports, and invoice PDFs into clean Excel spreadsheets or CSV files 100% locally—with automatic OCR for scanned tables.",
    category: "convert",
    icon: "PdfExcel",
    accent: "text-emerald-600",
    bgTint: "bg-emerald-50 border-emerald-200/80",
    seoTitle: "Bank Statement PDF to Excel & CSV Offline — Free Private Converter",
    seoDescription:
      "Extract tables from bank statements and PDFs to Excel (.xls) and CSV directly in your browser with zero uploads.",
    faqs: [
      {
        q: "Is it safe to convert bank statements to Excel here?",
        a: "Yes. Unlike cloud converters, Pagyx extracts all rows and columns inside your browser tab with 0 bytes uploaded to any server.",
      },
    ],
  },
  {
    slug: "passport-photo-maker",
    name: "Passport & Visa Photo Maker",
    shortDesc: "Create India, US, UK & Schengen passport photos (<200KB) + 4×6 print sheets.",
    longDesc:
      "Crop any portrait photo to official India (35×45 mm), US (2×2 in), UK/Schengen, or PAN card dimensions locally—download a <200KB digital photo or a printable 4×6 sheet.",
    category: "images",
    icon: "PassportId",
    accent: "text-blue-600",
    bgTint: "bg-blue-50 border-blue-200/80",
    seoTitle: "Free Passport & Visa Photo Maker Offline — 35×45mm, 2×2in & 4×6 Sheet",
    seoDescription:
      "Make India, US, UK, and Schengen passport photos and 4×6 printable sheets locally in your browser without uploading your photo.",
    faqs: [
      {
        q: "Does it keep the file size under 200KB for online visa portals?",
        a: "Yes! Single passport downloads are automatically optimized under 200KB while staying crisp for government and visa portals.",
      },
    ],
  },
  {
    slug: "image-to-text",
    name: "Image to Text (Offline OCR)",
    shortDesc: "Extract editable text from screenshots, receipts & photos right in your browser.",
    longDesc:
      "Drop or paste (Ctrl+V) any screenshot, receipt, or book photo to extract copyable text using local browser OCR—no uploads, no account required.",
    category: "images",
    icon: "OcrScan",
    accent: "text-violet-600",
    bgTint: "bg-violet-50 border-violet-200/80",
    seoTitle: "Free Image to Text OCR Offline — Extract Text from Screenshots Locally",
    seoDescription:
      "Convert images, screenshots, and receipts to editable text directly in your browser with free local OCR.",
    faqs: [
      {
        q: "Can I paste a screenshot directly from my clipboard?",
        a: "Yes! Just press Ctrl+V (or Cmd+V on Mac) anywhere on the page to start extracting text immediately.",
      },
    ],
  },
  {
    slug: "compare-pdf",
    name: "Compare Two PDFs",
    shortDesc: "Spot every added or deleted line between two contract or resume versions.",
    longDesc:
      "Drop v1 and v2 of any legal contract, policy, or resume to highlight every added and removed line side-by-side—100% offline in your browser.",
    category: "organize",
    icon: "PdfCompare",
    accent: "text-rose-600",
    bgTint: "bg-rose-50 border-rose-200/80",
    seoTitle: "Compare Two PDFs Offline — Free Private PDF Diff Tool",
    seoDescription:
      "Compare two PDF documents line-by-line in your browser to spot added and removed text without uploading confidential files.",
    faqs: [
      {
        q: "Can I export the differences as a report?",
        a: "Yes, click Export Report to download a clean text summary of every added and removed line.",
      },
    ],
  },
];
