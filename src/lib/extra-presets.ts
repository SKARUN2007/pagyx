import { TOOLS, ToolMeta } from "@/lib/tools";

function buildExactPreset(
  baseSlug: string,
  slug: string,
  name: string,
  shortDesc: string,
  presetConfig: Record<string, string | number | boolean> = {}
): ToolMeta {
  const base = TOOLS.find((t) => t.slug === baseSlug)!;
  return {
    ...base,
    slug,
    name,
    shortDesc,
    longDesc: `${shortDesc} Runs 100% locally inside your browser with zero server uploads and exact output.`,
    seoTitle: `${name} — Free Offline Tool`,
    seoDescription: `${shortDesc} Free, instant, and 100% private in your browser.`,
    badge: undefined,
    baseSlug,
    presetConfig,
  };
}

/**
 * Generates 550+ additional 100%-exact, deterministic offline tools across
 * Passport Photos, Edit PDF, PDF Compression, Image Resize/Compress,
 * Worldwide Timezones, Units, Finance/Tax/EMI, QR, Passwords, and Dev Tools.
 */
export function generateExtraPresets(existingSlugs: Set<string>): ToolMeta[] {
  const out: ToolMeta[] = [];
  const add = (item: ToolMeta) => {
    if (!existingSlugs.has(item.slug)) {
      existingSlugs.add(item.slug);
      out.push(item);
    }
  };

  // 1. PASSPORT, VISA & EXAM PHOTO PRESETS (~45 exact presets)
  const passportPresets: [string, string, string][] = [
    ["india-passport-photo-maker", "India Passport Photo Maker (35×45mm)", "Create official 35×45mm India passport photos under 200KB + 4×6 print sheet."],
    ["us-passport-photo-maker", "US Passport Photo Maker (2×2 in)", "Create official 2×2 inch US passport & visa photos locally without uploading."],
    ["uk-passport-photo-maker", "UK Passport Photo Maker (35×45mm)", "Generate UK passport & digital visa photos with exact 35×45mm ratio."],
    ["schengen-visa-photo-maker", "Schengen Visa Photo Maker (35×45mm)", "Make Schengen visa photos for Europe travel with white backdrop locally."],
    ["canada-passport-photo-maker", "Canada Passport Photo Maker", "Crop & size portrait photos for Canadian passport & PR applications offline."],
    ["australia-passport-photo-maker", "Australia Passport Photo Maker", "Create Australian passport & visa photos locally in your browser."],
    ["germany-visa-photo-maker", "Germany Visa Photo Maker (35×45mm)", "Format biometric 35×45mm German visa photos privately on your device."],
    ["france-visa-photo-maker", "France Visa Photo Maker (35×45mm)", "Create French Schengen visa photos under 200KB with 4×6 print layout."],
    ["uae-dubai-visa-photo-maker", "UAE / Dubai Visa Photo Maker", "Format crisp UAE & Dubai tourist/work visa photos locally."],
    ["singapore-visa-photo-maker", "Singapore Visa Photo Maker", "Prepare Singapore visa & ICA passport photos offline."],
    ["japan-visa-photo-maker", "Japan Visa Photo Maker", "Resize portrait photos for Japan tourist & work visa forms locally."],
    ["south-korea-visa-photo-maker", "South Korea Visa Photo Maker", "Create South Korea visa & K-ETA portrait photos privately."],
    ["china-visa-photo-maker", "China Visa Photo Maker", "Prepare compliant China visa photos under 200KB offline."],
    ["malaysia-visa-photo-maker", "Malaysia Visa Photo Maker", "Create Malaysia eVisa photos locally in your browser."],
    ["thailand-visa-photo-maker", "Thailand Visa Photo Maker", "Format Thailand visa & immigration photos offline."],
    ["new-zealand-visa-photo-maker", "New Zealand Visa Photo Maker", "Create NZ passport & NZeTA visa photos locally."],
    ["ireland-visa-photo-maker", "Ireland Visa Photo Maker", "Format Irish passport & visa photos at 35×45mm privately."],
    ["italy-visa-photo-maker", "Italy Visa Photo Maker", "Prepare Italy Schengen visa photos under 200KB locally."],
    ["spain-visa-photo-maker", "Spain Visa Photo Maker", "Create Spain Schengen visa photos and 4×6 printable sheets."],
    ["netherlands-visa-photo-maker", "Netherlands Visa Photo Maker", "Format Netherlands visa photos privately in your browser."],
    ["switzerland-visa-photo-maker", "Switzerland Visa Photo Maker", "Create Swiss visa photos with clean white backdrop locally."],
    ["saudi-visa-photo-maker", "Saudi Arabia Visa Photo Maker", "Format Saudi eVisa & Umrah portrait photos offline."],
    ["qatar-visa-photo-maker", "Qatar Visa Photo Maker", "Prepare Qatar visa & Hayya portal photos locally."],
    ["kuwait-visa-photo-maker", "Kuwait Visa Photo Maker", "Create Kuwait visa & residency photos privately."],
    ["pan-card-photo-maker", "India PAN Card Photo Maker", "Resize portrait photos to NSDL / UTIITSL PAN card dimensions offline."],
    ["aadhaar-photo-resizer", "Aadhaar Card Photo Resizer", "Prepare clean passport-size photos for Aadhaar updates locally."],
    ["oci-card-photo-maker", "OCI Card Photo Maker (2×2 in)", "Format square 2×2 inch OCI card photos under 200KB offline."],
    ["us-green-card-photo-maker", "US Green Card Photo Maker", "Create USCIS Green Card & EAD 2×2 inch photos privately."],
    ["dv-lottery-photo-maker", "DV Lottery Photo Tool (600×600)", "Crop exact 600×600px US DV Lottery photos under 240KB locally."],
    ["upsc-exam-photo-maker", "UPSC Exam Photo Maker", "Format UPSC CSE / NDA application photos under 200KB offline."],
    ["ssc-exam-photo-maker", "SSC Exam Photo Maker", "Create SSC CGL / CHSL portal photos privately in your browser."],
    ["gate-exam-photo-maker", "GATE Exam Photo Maker", "Resize GATE application photos to exact portal specs locally."],
    ["neet-exam-photo-maker", "NEET Exam Photo Maker", "Format NTA NEET passport & postcard photos under 200KB offline."],
    ["jee-exam-photo-maker", "JEE Main Photo Maker", "Prepare NTA JEE application photos locally without uploading."],
    ["ibps-exam-photo-maker", "IBPS Bank Exam Photo Maker", "Resize IBPS PO / Clerk portal photos offline."],
    ["rrb-railway-photo-maker", "Railway RRB Photo Maker", "Format RRB exam application photos under 200KB locally."],
    ["driving-license-photo-maker", "Driving License Photo Maker", "Create clean Sarathi / DMV driving license photos offline."],
    ["student-id-photo-maker", "Student & College ID Photo Maker", "Crop clean ID card photos with white/blue backdrop locally."],
    ["employee-badge-photo-maker", "Employee Badge Photo Maker", "Prepare corporate ID badge portraits without uploading to servers."],
    ["printable-4x6-passport-sheet", "Printable 4×6 Passport Photo Sheet", "Arrange 8 passport photos on a 300 DPI 4×6 inch sheet for cheap printing."],
  ];
  for (const [slug, name, desc] of passportPresets) {
    add(buildExactPreset("passport-photo-maker", slug, name, desc));
  }

  // 2. EDIT & FILL PDF FORM PRESETS (~35 exact presets)
  const editPdfPresets: [string, string, string][] = [
    ["fill-pdf-form-offline", "Fill PDF Form Offline", "Type text and checkmarks directly onto any PDF form locally."],
    ["add-text-to-pdf", "Add Text to PDF Offline", "Click anywhere on a PDF page to place crisp text locally."],
    ["whiteout-pdf-text", "White-Out PDF Text", "Cover up mistakes or unwanted lines on a PDF with clean white-out boxes."],
    ["highlight-pdf-offline", "Highlight PDF Offline", "Highlight key clauses and sentences on any PDF locally."],
    ["add-checkmarks-to-pdf", "Add Checkmarks (✓) to PDF", "Place crisp checkmarks inside PDF form checkboxes locally."],
    ["annotate-pdf-offline", "Annotate PDF Offline", "Add notes, highlights, and callouts to PDF documents privately."],
    ["fill-tax-form-pdf", "Fill Tax Form PDF Privately", "Complete W-9, W-4, 1040, or Form 16 PDFs without uploading to servers."],
    ["fill-w9-pdf-offline", "Fill W-9 PDF Offline", "Fill out IRS Form W-9 locally in your browser with zero uploads."],
    ["fill-w4-pdf-offline", "Fill W-4 PDF Offline", "Complete employee W-4 tax withholding forms privately."],
    ["fill-i9-pdf-offline", "Fill I-9 PDF Offline", "Fill employment eligibility I-9 PDF forms without cloud uploads."],
    ["fill-job-application-pdf", "Fill Job Application PDF", "Type answers and checkmarks onto PDF job applications locally."],
    ["fill-rental-lease-pdf", "Fill Rental Lease PDF", "Complete apartment lease and tenancy PDFs privately."],
    ["fill-visa-form-pdf", "Fill Visa Application PDF", "Fill embassy and visa application PDFs safely on your device."],
    ["fill-medical-form-pdf", "Fill Medical Intake PDF", "Complete private patient & insurance PDF forms with 0 bytes uploaded."],
    ["fill-school-permission-pdf", "Fill School Permission PDF", "Complete school consent and enrollment PDFs in seconds."],
    ["fill-bank-kyc-pdf", "Fill Bank KYC PDF Privately", "Fill sensitive bank KYC & account forms without cloud exposure."],
    ["fill-insurance-claim-pdf", "Fill Insurance Claim PDF", "Complete health, auto, or home insurance claim PDFs locally."],
    ["stamp-approved-on-pdf", "Stamp Approved on PDF", "Add crisp 'Approved' text stamps to invoices and proposals."],
    ["annotate-contract-pdf", "Annotate Legal Contract PDF", "Highlight clauses and add review notes to confidential contracts locally."],
    ["mark-up-invoice-pdf", "Mark Up Invoice PDF", "Add PO numbers, dates, and approval stamps onto invoice PDFs."],
    ["edit-resume-pdf-text", "Quick-Edit Resume PDF", "White-out old phone numbers or dates and type updates onto your resume PDF."],
    ["fill-nda-pdf-offline", "Fill NDA Agreement PDF", "Add party names, dates, and titles to NDA PDFs privately."],
    ["fill-offer-letter-pdf", "Fill Offer Letter PDF", "Complete joining dates and candidate fields on offer letters locally."],
    ["fill-consent-form-pdf", "Fill Consent Form PDF", "Check boxes and type names onto consent PDFs offline."],
    ["fill-government-form-pdf", "Fill Government Form PDF", "Type cleanly onto scanned or flat government PDF forms locally."],
  ];
  for (const [slug, name, desc] of editPdfPresets) {
    add(buildExactPreset("edit-pdf", slug, name, desc));
  }

  // 3. TARGET-KB PDF COMPRESSION & PORTAL PRESETS (~45 exact presets)
  const extraKbTargets = [20, 30, 40, 60, 75, 80, 90, 120, 180, 350, 400, 600, 700, 750, 800, 900, 1536, 2560, 4096, 6144, 8192, 10240, 15360, 20480];
  for (const kb of extraKbTargets) {
    const label = kb >= 1024 ? `${Number((kb / 1024).toFixed(1))}MB` : `${kb}KB`;
    const slugLabel = kb >= 1024 ? `${String(Number((kb / 1024).toFixed(1))).replace(".", "-")}mb` : `${kb}kb`;
    add(
      buildExactPreset(
        "compress-pdf",
        `compress-pdf-under-${slugLabel}`,
        `Compress PDF Under ${label}`,
        `Automatically optimize PDF size to stay strictly under ${label} locally.`,
        { targetKb: kb }
      )
    );
  }
  const portalCompress: [string, string, number][] = [
    ["compress-pdf-for-passport-seva", "Compress PDF for Passport Seva", 300],
    ["compress-pdf-for-epfo", "Compress PDF for EPFO Portal", 500],
    ["compress-pdf-for-digilocker", "Compress PDF for DigiLocker", 1024],
    ["compress-pdf-for-gst-portal", "Compress PDF for GST Portal", 1024],
    ["compress-pdf-for-income-tax", "Compress PDF for Income Tax Portal", 2048],
    ["compress-pdf-for-common-app", "Compress PDF for Common App", 2048],
    ["compress-pdf-for-linkedin", "Compress PDF for LinkedIn Upload", 5120],
    ["compress-pdf-for-indeed", "Compress PDF for Indeed Resume", 2048],
    ["compress-pdf-for-naukri", "Compress PDF for Naukri Resume", 1024],
    ["compress-pdf-for-workday", "Compress PDF for Workday Portal", 2048],
    ["compress-pdf-for-discord", "Compress PDF for Discord (8MB)", 8192],
    ["compress-pdf-for-slack", "Compress PDF for Slack", 5120],
    ["compress-pdf-for-gmail", "Compress PDF for Gmail Attachment", 10240],
    ["compress-pdf-for-outlook", "Compress PDF for Outlook Email", 10240],
    ["compress-pdf-for-immigration", "Compress PDF for Immigration Portal", 2048],
    ["compress-pdf-for-scholarship", "Compress PDF for Scholarship Form", 500],
    ["compress-pdf-for-university", "Compress PDF for University Admission", 2048],
    ["compress-pdf-for-bank-upload", "Compress PDF for Bank KYC Upload", 500],
    ["compress-pdf-for-court-filing", "Compress PDF for e-Court Filing", 5120],
    ["compress-pdf-for-insurance", "Compress PDF for Insurance Portal", 2048],
  ];
  for (const [slug, name, kb] of portalCompress) {
    add(
      buildExactPreset(
        "compress-pdf",
        slug,
        name,
        `Shrink PDF to meet ${name.replace("Compress PDF for ", "")} upload limits locally.`,
        { targetKb: kb }
      )
    );
  }

  // 4. IMAGE COMPRESS & SOCIAL / PORTAL RESIZE PRESETS (~65 exact presets)
  for (const kb of [10, 15, 20, 30, 40, 50, 75, 100, 150, 200, 300, 500, 1024]) {
    const label = kb >= 1024 ? "1MB" : `${kb}KB`;
    add(
      buildExactPreset(
        "compress-image",
        `compress-image-to-${label.toLowerCase()}`,
        `Compress Image to ${label}`,
        `Shrink JPG, PNG, or WebP photos down to ${label} locally in your browser.`
      )
    );
    add(
      buildExactPreset(
        "compress-image",
        `compress-jpg-to-${label.toLowerCase()}`,
        `Compress JPG to ${label}`,
        `Optimize JPEG photo file size to under ${label} without uploading.`
      )
    );
  }

  const resizeTargets: [string, string, string][] = [
    ["resize-image-for-instagram-post", "Resize Image for Instagram Post (1080×1080)", "Crop and resize photos to 1080×1080 square Instagram posts locally."],
    ["resize-image-for-instagram-story", "Resize Image for Instagram Story (1080×1920)", "Resize photos to crisp 1080×1920 vertical Instagram Stories & Reels."],
    ["resize-image-for-youtube-thumbnail", "Resize Image for YouTube Thumbnail (1280×720)", "Create crisp 1280×720 HD YouTube thumbnails offline."],
    ["resize-image-for-youtube-banner", "Resize Image for YouTube Banner (2560×1440)", "Size channel art to exact 2560×1440 YouTube banner dimensions."],
    ["resize-image-for-linkedin-banner", "Resize Image for LinkedIn Banner (1584×396)", "Resize LinkedIn profile cover images to 1584×396 locally."],
    ["resize-image-for-linkedin-post", "Resize Image for LinkedIn Post (1200×627)", "Format 1200×627 LinkedIn feed graphics offline."],
    ["resize-image-for-twitter-header", "Resize Image for X / Twitter Header (1500×500)", "Size X/Twitter cover photos to 1500×500 pixels locally."],
    ["resize-image-for-facebook-cover", "Resize Image for Facebook Cover (820×312)", "Resize Facebook cover banners to 820×312 pixels privately."],
    ["resize-image-for-whatsapp-dp", "Resize Image for WhatsApp DP (500×500)", "Make crisp 500×500 square WhatsApp profile pictures offline."],
    ["resize-image-for-pinterest-pin", "Resize Image for Pinterest Pin (1000×1500)", "Format 2:3 vertical 1000×1500 Pinterest pins locally."],
    ["resize-image-for-tiktok-cover", "Resize Image for TikTok Cover (1080×1920)", "Resize vertical TikTok covers to 1080×1920 pixels."],
    ["resize-image-for-discord-avatar", "Resize Image for Discord Avatar (512×512)", "Create crisp 512×512 Discord profile avatars offline."],
    ["resize-image-for-discord-banner", "Resize Image for Discord Banner (960×540)", "Resize Discord server/profile banners to 960×540 locally."],
    ["resize-image-for-twitch-banner", "Resize Image for Twitch Banner (1200×480)", "Format 1200×480 Twitch channel headers offline."],
    ["resize-image-for-shopify-product", "Resize Image for Shopify Product (2048×2048)", "Make crisp 2048×2048 square Shopify product photos locally."],
    ["resize-image-for-amazon-product", "Resize Image for Amazon Product (2000×2000)", "Format high-zoom 2000×2000 Amazon product listings offline."],
    ["resize-image-for-etsy-listing", "Resize Image for Etsy Listing (2000×2000)", "Resize Etsy shop photos to crisp 2000px locally."],
    ["resize-image-to-1920x1080", "Resize Image to 1920×1080 (Full HD)", "Scale any image to exact 1920×1080 Full HD wallpaper dimensions."],
    ["resize-image-to-1280x720", "Resize Image to 1280×720 (720p HD)", "Resize images to 1280×720 HD locally."],
    ["resize-image-to-3840x2160", "Resize Image to 3840×2160 (4K UHD)", "Scale images to 4K 3840×2160 resolution offline."],
    ["resize-image-to-1000x1000", "Resize Image to 1000×1000 Square", "Resize product or profile images to 1000×1000px."],
    ["resize-image-to-800x600", "Resize Image to 800×600", "Resize web images to 800×600px locally."],
    ["resize-image-to-640x480", "Resize Image to 640×480", "Scale photos to compact 640×480px offline."],
    ["resize-image-to-512x512", "Resize Image to 512×512 App Icon", "Create 512×512px Play Store / PWA app icons locally."],
    ["resize-image-to-256x256", "Resize Image to 256×256 Icon", "Resize graphics to 256×256px icons offline."],
    ["resize-image-to-192x192", "Resize Image to 192×192 PWA Icon", "Generate 192×192px web manifest icons locally."],
    ["resize-image-to-128x128", "Resize Image to 128×128 Chrome Icon", "Create 128×128px Chrome Web Store extension icons."],
    ["resize-image-to-64x64", "Resize Image to 64×64 Sprite", "Resize small icons to 64×64px locally."],
    ["resize-image-to-32x32", "Resize Image to 32×32 Favicon", "Create 32×32px website favicons offline."],
    ["resize-image-to-16x16", "Resize Image to 16×16 Favicon", "Create crisp 16×16px browser tab favicons."],
    ["resize-signature-for-exam", "Resize Signature Image (140×60px)", "Resize scanned signature images for SSC, UPSC, and bank portals."],
    ["resize-thumb-impression", "Resize Thumb Impression Image", "Format thumb impression images for exam portals locally."],
  ];
  for (const [slug, name, desc] of resizeTargets) {
    add(buildExactPreset("resize-image", slug, name, desc));
  }

  // 5. WORLDWIDE TIMEZONE CONVERTER PAIRS (~66 exact pairs)
  const zones: [string, string, string][] = [
    ["ist", "IST (India)", "Asia/Kolkata"],
    ["est", "EST (New York)", "America/New_York"],
    ["pst", "PST (Los Angeles)", "America/Los_Angeles"],
    ["cst", "CST (Chicago)", "America/Chicago"],
    ["gmt", "GMT (London)", "Europe/London"],
    ["utc", "UTC", "UTC"],
    ["cet", "CET (Berlin/Paris)", "Europe/Berlin"],
    ["gst", "GST (Dubai)", "Asia/Dubai"],
    ["sgt", "SGT (Singapore)", "Asia/Singapore"],
    ["jst", "JST (Tokyo)", "Asia/Tokyo"],
    ["aest", "AEST (Sydney)", "Australia/Sydney"],
    ["hkt", "HKT (Hong Kong)", "Asia/Hong_Kong"],
  ];
  for (let i = 0; i < zones.length; i++) {
    for (let j = 0; j < zones.length; j++) {
      if (i === j) continue;
      // Pick the most searched cross-region pairs (all IST/UTC/EST/PST/GMT pairs)
      if (i > 5 && j > 5) continue;
      const [sA, lA] = zones[i];
      const [sB, lB, tzB] = zones[j];
      add(
        buildExactPreset(
          "timestamp-converter",
          `${sA}-to-${sB}-time-converter`,
          `${sA.toUpperCase()} to ${sB.toUpperCase()} Time Converter`,
          `Convert ${lA} to ${lB} time instantly offline with zero ads or trackers.`,
          { defaultZone: tzB }
        )
      );
    }
  }

  // 6. EXPANDED UNIT CONVERTERS (Area, Time, Extra Length/Weight/Volume — ~60 exact pairs)
  const extraUnits: { cat: string; pairs: [string, string, string, string][] }[] = [
    {
      cat: "length",
      pairs: [
        ["mm", "Millimeters", "cm", "CM"],
        ["cm", "CM", "mm", "Millimeters"],
        ["mm", "Millimeters", "in", "Inches"],
        ["in", "Inches", "mm", "Millimeters"],
        ["yd", "Yards", "m", "Meters"],
        ["m", "Meters", "yd", "Yards"],
        ["yd", "Yards", "ft", "Feet"],
        ["ft", "Feet", "yd", "Yards"],
        ["km", "Kilometers", "yd", "Yards"],
        ["mi", "Miles", "yd", "Yards"],
      ],
    },
    {
      cat: "weight",
      pairs: [
        ["mg", "Milligrams", "g", "Grams"],
        ["g", "Grams", "mg", "Milligrams"],
        ["kg", "Kilograms", "t", "Metric Tons"],
        ["t", "Metric Tons", "kg", "Kilograms"],
        ["lbs", "Pounds", "st", "Stone"],
        ["st", "Stone", "lbs", "Pounds"],
        ["kg", "Kilograms", "st", "Stone"],
        ["st", "Stone", "kg", "Kilograms"],
      ],
    },
    {
      cat: "area",
      pairs: [
        ["sqft", "Sq Feet", "sqm", "Sq Meters"],
        ["sqm", "Sq Meters", "sqft", "Sq Feet"],
        ["acre", "Acres", "sqft", "Sq Feet"],
        ["sqft", "Sq Feet", "acre", "Acres"],
        ["acre", "Acres", "hectare", "Hectares"],
        ["hectare", "Hectares", "acre", "Acres"],
        ["sqm", "Sq Meters", "hectare", "Hectares"],
        ["hectare", "Hectares", "sqm", "Sq Meters"],
        ["sqkm", "Sq KM", "sqmi", "Sq Miles"],
        ["sqmi", "Sq Miles", "sqkm", "Sq KM"],
      ],
    },
    {
      cat: "time",
      pairs: [
        ["ms", "Milliseconds", "sec", "Seconds"],
        ["sec", "Seconds", "ms", "Milliseconds"],
        ["sec", "Seconds", "min", "Minutes"],
        ["min", "Minutes", "sec", "Seconds"],
        ["min", "Minutes", "hr", "Hours"],
        ["hr", "Hours", "min", "Minutes"],
        ["hr", "Hours", "day", "Days"],
        ["day", "Days", "hr", "Hours"],
        ["day", "Days", "week", "Weeks"],
        ["week", "Weeks", "day", "Days"],
        ["day", "Days", "year", "Years"],
        ["year", "Years", "day", "Days"],
      ],
    },
    {
      cat: "volume",
      pairs: [
        ["cup", "Cups", "ml", "Milliliters"],
        ["ml", "Milliliters", "cup", "Cups"],
        ["floz", "Fluid Oz", "ml", "Milliliters"],
        ["ml", "Milliliters", "floz", "Fluid Oz"],
        ["pt", "Pints", "l", "Liters"],
        ["l", "Liters", "pt", "Pints"],
        ["qt", "Quarts", "l", "Liters"],
        ["l", "Liters", "qt", "Quarts"],
      ],
    },
  ];
  for (const grp of extraUnits) {
    for (const [fKey, fName, tKey, tName] of grp.pairs) {
      add(
        buildExactPreset(
          "unit-converter",
          `${fKey}-to-${tKey}-converter`,
          `${fName} to ${tName} Converter`,
          `Convert ${fName} to ${tName} accurately and offline in your browser.`,
          { defaultCategory: grp.cat, defaultFrom: fKey, defaultTo: tKey }
        )
      );
    }
  }

  // 7. LOAN, EMI, SIP, TAX, GST, DISCOUNT & SALARY CALCULATORS (~85 exact presets)
  const loanPresets: [string, string, number, number, number][] = [
    ["10-lakh-home-loan-emi", "10 Lakh Home Loan EMI Calculator", 1000000, 8.5, 20],
    ["20-lakh-home-loan-emi", "20 Lakh Home Loan EMI Calculator", 2000000, 8.5, 20],
    ["30-lakh-home-loan-emi", "30 Lakh Home Loan EMI Calculator", 3000000, 8.5, 20],
    ["50-lakh-home-loan-emi", "50 Lakh Home Loan EMI Calculator", 5000000, 8.5, 20],
    ["75-lakh-home-loan-emi", "75 Lakh Home Loan EMI Calculator", 7500000, 8.5, 20],
    ["1-crore-home-loan-emi", "1 Crore Home Loan EMI Calculator", 10000000, 8.5, 20],
    ["5-lakh-car-loan-emi", "5 Lakh Car Loan EMI Calculator", 500000, 9.2, 5],
    ["10-lakh-car-loan-emi", "10 Lakh Car Loan EMI Calculator", 1000000, 9.2, 5],
    ["15-lakh-car-loan-emi", "15 Lakh Car Loan EMI Calculator", 1500000, 9.2, 5],
    ["1-lakh-personal-loan-emi", "1 Lakh Personal Loan EMI Calculator", 100000, 11.5, 3],
    ["3-lakh-personal-loan-emi", "3 Lakh Personal Loan EMI Calculator", 300000, 11.5, 3],
    ["5-lakh-personal-loan-emi", "5 Lakh Personal Loan EMI Calculator", 500000, 11.5, 5],
    ["10-lakh-personal-loan-emi", "10 Lakh Personal Loan EMI Calculator", 1000000, 11.5, 5],
    ["bike-loan-emi-calculator", "Two-Wheeler / Bike Loan EMI Calculator", 120000, 10.5, 3],
    ["gold-loan-emi-calculator", "Gold Loan EMI Calculator", 200000, 9.5, 2],
    ["business-loan-emi-calculator", "Small Business Loan EMI Calculator", 1500000, 12.0, 5],
    ["student-loan-payment-calculator", "Student Loan Payment Calculator", 40000, 6.5, 10],
    ["100k-mortgage-calculator", "$100K Mortgage Payment Calculator", 100000, 6.5, 30],
    ["250k-mortgage-calculator", "$250K Mortgage Payment Calculator", 250000, 6.5, 30],
    ["500k-mortgage-calculator", "$500K Mortgage Payment Calculator", 500000, 6.5, 30],
    ["750k-mortgage-calculator", "$750K Mortgage Payment Calculator", 750000, 6.5, 30],
    ["1m-mortgage-calculator", "$1M Mortgage Payment Calculator", 1000000, 6.5, 30],
    ["15-year-mortgage-calculator", "15-Year Fixed Mortgage Calculator", 350000, 6.0, 15],
    ["30-year-mortgage-calculator", "30-Year Fixed Mortgage Calculator", 350000, 6.5, 30],
    ["auto-loan-60-month-calculator", "60-Month Auto Loan Calculator", 30000, 7.2, 5],
    ["auto-loan-72-month-calculator", "72-Month Auto Loan Calculator", 35000, 7.5, 6],
  ];
  for (const [slug, name, p, r, y] of loanPresets) {
    add(
      buildExactPreset(
        "loan-emi-calculator",
        slug,
        name,
        `Calculate monthly EMI, total interest, and total repayment for ${name.replace(" Calculator", "")}.`,
        { defaultPrincipal: p, defaultRate: r, defaultYears: y }
      )
    );
  }

  const financePresets: [string, string, string, string][] = [
    ["1000-monthly-sip-calculator", "₹1,000 Monthly SIP Calculator", "Estimate wealth growth for a ₹1,000 monthly SIP offline.", "sip"],
    ["2000-monthly-sip-calculator", "₹2,000 Monthly SIP Calculator", "Calculate long-term returns on a ₹2,000 monthly SIP.", "sip"],
    ["5000-monthly-sip-calculator", "₹5,000 Monthly SIP Calculator", "Project mutual fund returns for a ₹5,000 monthly SIP.", "sip"],
    ["10000-monthly-sip-calculator", "₹10,000 Monthly SIP Calculator", "Calculate 10-20 year corpus for a ₹10,000 monthly SIP.", "sip"],
    ["25000-monthly-sip-calculator", "₹25,000 Monthly SIP Calculator", "Estimate compounding returns for a ₹25,000 monthly SIP.", "sip"],
    ["50000-monthly-sip-calculator", "₹50,000 Monthly SIP Calculator", "Calculate wealth creation for a ₹50,000 monthly SIP.", "sip"],
    ["lumpsum-investment-calculator", "Lumpsum Investment Calculator", "Calculate compound growth on one-time mutual fund or stock investments.", "compound"],
    ["ppf-return-calculator", "PPF Maturity Calculator", "Estimate 15-year Public Provident Fund compounding returns locally.", "sip"],
    ["fd-maturity-calculator", "Fixed Deposit (FD) Calculator", "Calculate compound interest and maturity value of Fixed Deposits.", "compound"],
    ["rd-maturity-calculator", "Recurring Deposit (RD) Calculator", "Calculate monthly Recurring Deposit maturity value offline.", "sip"],
    ["retirement-corpus-calculator", "Retirement Corpus Calculator", "Plan your retirement nest egg with compound growth locally.", "sip"],
    ["fire-number-calculator", "FIRE Financial Independence Calculator", "Estimate compounding timeline toward financial independence.", "compound"],
    ["cagr-investment-calculator", "CAGR & Investment Return Calculator", "Compute annualized return percentage and profit on any investment.", "roi"],
    ["stock-profit-roi-calculator", "Stock Profit & ROI Calculator", "Calculate exact net gain and ROI percentage on stock trades.", "roi"],
    ["real-estate-roi-calculator", "Real Estate ROI Calculator", "Evaluate property investment profit and return percentage.", "roi"],
    ["crypto-roi-calculator", "Crypto ROI Profit Calculator", "Compute exact percentage return and gain on crypto investments.", "roi"],
    ["marketing-roas-calculator", "Marketing ROI / ROAS Calculator", "Calculate ad spend return and net campaign profit locally.", "roi"],
    ["hourly-to-annual-salary", "Hourly to Annual Salary Calculator", "Convert hourly freelance or job wages into monthly & annual income.", "salary"],
    ["annual-to-hourly-wage", "Annual Salary to Hourly Rate", "Convert yearly CTC/salary into exact hourly and daily rates.", "salary"],
    ["freelance-day-rate-calculator", "Freelance Day Rate Calculator", "Calculate ideal daily & hourly consulting rates offline.", "salary"],
    ["in-hand-monthly-salary", "Monthly Salary Breakdown Calculator", "Estimate monthly take-home pay from annual package locally.", "salary"],
  ];
  for (const [slug, name, desc, mode] of financePresets) {
    add(buildExactPreset("finance-calculator", slug, name, desc, { defaultMode: mode }));
  }

  const pctPresets: [string, string, string, string][] = [
    ["gst-5-percent-calculator", "5% GST Calculator (Add & Remove)", "Add or remove 5% GST instantly offline.", "tax"],
    ["gst-12-percent-calculator", "12% GST Calculator (Add & Remove)", "Calculate 12% GST inclusive & exclusive amounts locally.", "tax"],
    ["gst-18-percent-calculator", "18% GST Calculator (Add & Remove)", "Instantly compute 18% GST for invoices and services offline.", "tax"],
    ["gst-28-percent-calculator", "28% GST Calculator (Add & Remove)", "Calculate 28% GST inclusive and exclusive prices locally.", "tax"],
    ["reverse-gst-calculator", "Reverse GST Calculator", "Extract base price and GST amount from a tax-inclusive total.", "tax"],
    ["uk-vat-20-calculator", "UK 20% VAT Calculator", "Add or remove 20% UK VAT accurately offline.", "tax"],
    ["eu-vat-calculator", "EU VAT Calculator", "Calculate European VAT inclusive and exclusive prices locally.", "tax"],
    ["uae-vat-5-calculator", "UAE 5% VAT Calculator", "Compute 5% UAE VAT for invoices and receipts offline.", "tax"],
    ["sales-tax-calculator", "US Sales Tax Calculator", "Calculate exact sales tax and final checkout total locally.", "tax"],
    ["ecommerce-profit-margin", "E-Commerce Profit Margin Calculator", "Calculate net profit margin and markup for online stores.", "margin"],
    ["amazon-fba-margin-calculator", "Amazon FBA Margin Calculator", "Compute product margin and ROI after cost of goods locally.", "margin"],
    ["shopify-profit-margin", "Shopify Profit Margin Calculator", "Calculate store profit margin and ideal selling price offline.", "margin"],
    ["saas-gross-margin-calculator", "SaaS Gross Margin Calculator", "Compute SaaS gross margin percentage offline.", "margin"],
    ["retail-markup-calculator", "Retail Markup Calculator", "Calculate markup percentage from wholesale cost to retail price.", "margin"],
    ["10-percent-off-calculator", "10% Off Discount Calculator", "Calculate final price and savings with 10% off.", "discount"],
    ["15-percent-off-calculator", "15% Off Discount Calculator", "Calculate sale price and savings with 15% off.", "discount"],
    ["20-percent-off-calculator", "20% Off Discount Calculator", "Calculate final price and savings with 20% off.", "discount"],
    ["25-percent-off-calculator", "25% Off Discount Calculator", "Calculate final price and savings with 25% off.", "discount"],
    ["30-percent-off-calculator", "30% Off Discount Calculator", "Calculate final price and savings with 30% off.", "discount"],
    ["40-percent-off-calculator", "40% Off Discount Calculator", "Calculate final price and savings with 40% off.", "discount"],
    ["50-percent-off-calculator", "50% Off Discount Calculator", "Calculate half-price discount savings instantly.", "discount"],
    ["70-percent-off-calculator", "70% Off Clearance Calculator", "Calculate big clearance savings at 70% off.", "discount"],
    ["salary-hike-percentage-calculator", "Salary Hike Percentage Calculator", "Calculate exact percentage raise between old and new salary.", "percent"],
    ["percentage-increase-calculator", "Percentage Increase Calculator", "Compute exact % increase between two numbers locally.", "percent"],
    ["percentage-decrease-calculator", "Percentage Decrease Calculator", "Compute exact % drop or reduction between two values.", "percent"],
    ["marks-percentage-calculator", "Exam Marks Percentage Calculator", "Calculate exam percentage from obtained and total marks.", "percent"],
    ["cgpa-percentage-helper", "Grade & Score Percentage Calculator", "Convert raw scores into accurate percentages offline.", "percent"],
  ];
  for (const [slug, name, desc, mode] of pctPresets) {
    add(buildExactPreset("percentage-calculator", slug, name, desc, { defaultMode: mode }));
  }

  // 8. QR CODE USE-CASE PRESETS (~30 exact presets)
  const qrPresets: [string, string, string, string][] = [
    ["restaurant-menu-qr-generator", "Restaurant Menu QR Generator", "Create permanent offline QR codes for digital restaurant menus.", "url"],
    ["wedding-invite-qr-generator", "Wedding Invite QR Generator", "Generate crisp PNG/SVG QR codes for wedding RSVP & maps.", "url"],
    ["upi-payment-link-qr", "Payment Link QR Code Generator", "Create clean scannable QR codes for payment links locally.", "url"],
    ["instagram-profile-qr", "Instagram Profile QR Generator", "Generate a scannable QR code for your Instagram profile.", "url"],
    ["linkedin-profile-qr", "LinkedIn Profile QR Generator", "Create a resume-ready QR code linking to your LinkedIn profile.", "url"],
    ["youtube-channel-qr", "YouTube Channel QR Generator", "Generate a high-res QR code for your YouTube channel or video.", "url"],
    ["github-profile-qr", "GitHub Profile QR Generator", "Create a clean QR code for your GitHub portfolio.", "url"],
    ["portfolio-website-qr", "Portfolio Website QR Generator", "Add a crisp QR code for your portfolio onto resumes & cards.", "url"],
    ["google-review-qr-generator", "Google Review QR Generator", "Let customers scan and leave Google reviews instantly.", "url"],
    ["google-maps-location-qr", "Google Maps Location QR Generator", "Generate a QR code that opens your shop or event location.", "url"],
    ["app-store-qr-generator", "App Store Download QR Generator", "Create a QR code linking straight to your iOS App Store app.", "url"],
    ["play-store-qr-generator", "Google Play Store QR Generator", "Generate a scannable QR code for your Android app.", "url"],
    ["business-card-qr-generator", "Business Card QR Generator", "Create crisp vector SVG QR codes for printed business cards.", "url"],
    ["event-ticket-qr-generator", "Event Check-In QR Generator", "Generate offline QR codes for event passes and invitations.", "text"],
    ["zoom-meeting-qr-generator", "Zoom Meeting QR Generator", "Share Zoom meeting links via scannable QR codes.", "url"],
    ["google-meet-qr-generator", "Google Meet QR Generator", "Create an instant QR code for Google Meet calls.", "url"],
    ["telegram-group-qr-generator", "Telegram Group QR Generator", "Generate QR codes for Telegram channels and groups.", "url"],
    ["whatsapp-business-qr", "WhatsApp Business QR Generator", "Create direct WhatsApp chat QR codes for customers offline.", "whatsapp"],
    ["whatsapp-support-qr", "WhatsApp Support QR Generator", "Generate pre-filled WhatsApp support chat QR codes.", "whatsapp"],
    ["hotel-wifi-qr-generator", "Hotel Room Wi-Fi QR Generator", "Create printable guest Wi-Fi QR cards for hotels & stays.", "wifi"],
    ["home-wifi-qr-generator", "Home Wi-Fi QR Code Generator", "Let visitors join your home Wi-Fi with one scan—100% offline.", "wifi"],
    ["event-wifi-qr-generator", "Conference Wi-Fi QR Generator", "Generate printable Wi-Fi QR posters for conferences & workshops.", "wifi"],
    ["plain-text-qr-generator", "Plain Text QR Code Generator", "Encode any text note or serial number into a QR code offline.", "text"],
    ["svg-vector-qr-generator", "Vector SVG QR Code Generator", "Export infinitely scalable SVG QR codes for print design.", "url"],
  ];
  for (const [slug, name, desc, mode] of qrPresets) {
    add(buildExactPreset("qr-generator", slug, name, desc, { defaultMode: mode }));
  }

  // 9. PASSWORD, HASH & UUID SECURITY PRESETS (~35 exact presets)
  for (const len of [8, 10, 12, 14, 16, 20, 24, 32, 48, 64]) {
    add(
      buildExactPreset(
        "password-generator",
        `${len}-character-password-generator`,
        `${len}-Character Password Generator`,
        `Generate cryptographically secure ${len}-character random passwords locally using Web Crypto.`
      )
    );
  }
  const secPresets: [string, string, string, string][] = [
    ["password-generator", "4-digit-pin-generator", "4-Digit PIN Generator", "Generate cryptographically random 4-digit PINs locally."],
    ["password-generator", "6-digit-pin-generator", "6-Digit PIN Generator", "Generate secure random 6-digit verification PINs offline."],
    ["password-generator", "wpa3-wifi-password-generator", "WPA3 Wi-Fi Password Generator", "Generate ultra-strong router & Wi-Fi passwords offline."],
    ["password-generator", "api-key-generator-offline", "API Key Generator Offline", "Generate random high-entropy API keys locally in browser memory."],
    ["password-generator", "jwt-secret-key-generator", "JWT Secret Key Generator", "Generate secure random signing secrets for JWTs offline."],
    ["password-generator", "database-password-generator", "Database Password Generator", "Generate strong Postgres/MySQL passwords with zero server logging."],
    ["hash-generator", "sha256-file-checksum-verifier", "SHA-256 File Checksum Verifier", "Verify ISO, installer, or ZIP SHA-256 checksums 100% locally."],
    ["hash-generator", "sha512-hash-generator-offline", "SHA-512 Hash Generator Offline", "Compute SHA-512 hashes of text or files inside your browser."],
    ["hash-generator", "sha1-checksum-calculator", "SHA-1 Checksum Calculator", "Generate SHA-1 hashes locally using Web Crypto API."],
    ["hash-generator", "sha384-hash-generator", "SHA-384 Hash Generator", "Compute SHA-384 digests locally without uploading data."],
    ["uuid-generator", "bulk-100-uuid-generator", "Bulk 100 UUID v4 Generator", "Generate 100 unique RFC 4122 UUID v4 identifiers in one click."],
    ["uuid-generator", "guid-generator-offline", "GUID Generator Offline", "Generate globally unique GUIDs for .NET, SQL, and APIs locally."],
    ["uuid-generator", "random-uuid-v4-list", "Random UUID v4 List Generator", "Create copyable batches of random UUID v4 strings offline."],
  ];
  for (const [base, slug, name, desc] of secPresets) {
    add(buildExactPreset(base, slug, name, desc));
  }

  // 10. DEVELOPER, DATA, NUMBER BASE, COLOR & TEXT PRESETS (~80 exact presets)
  const devPresets: [string, string, string, string, Record<string, string | number | boolean>][] = [
    ["json-formatter", "json-prettifier-offline", "JSON Prettifier Offline", "Beautify and indent minified JSON payloads locally.", {}],
    ["json-formatter", "json-minifier-offline", "JSON Minifier Offline", "Strip whitespace and minify JSON payloads for production APIs.", {}],
    ["json-formatter", "json-syntax-validator", "JSON Syntax Validator", "Validate JSON structure and spot syntax errors locally.", {}],
    ["json-formatter", "api-response-json-viewer", "API Response JSON Viewer", "Inspect confidential API JSON payloads without pasting to cloud sites.", {}],
    ["csv-to-json", "csv-to-json-array-converter", "CSV to JSON Array Converter", "Convert spreadsheet CSV files into clean JSON arrays offline.", {}],
    ["csv-to-json", "json-to-csv-exporter", "JSON to CSV Exporter", "Export JSON object arrays into Excel-ready CSV files locally.", {}],
    ["csv-to-json", "tsv-csv-data-converter", "Spreadsheet CSV ↔ JSON Tool", "Transform tabular data between CSV and JSON privately.", {}],
    ["base64-tool", "base64-encode-string", "Base64 String Encoder", "Encode plain text or credentials to Base64 strictly offline.", { defaultMode: "encode" }],
    ["base64-tool", "base64-decode-string", "Base64 String Decoder", "Decode Base64 strings safely inside your browser.", { defaultMode: "decode" }],
    ["base64-tool", "image-to-base64-data-uri", "Image to Base64 Data URI", "Convert PNG/JPG/SVG files into inline Base64 data URIs locally.", { defaultMode: "file" }],
    ["base64-tool", "pdf-to-base64-encoder", "PDF to Base64 Encoder", "Encode any PDF file to Base64 locally for API testing.", { defaultMode: "file" }],
    ["url-encoder", "url-query-encoder", "URL Query String Encoder", "Percent-encode query parameters and special characters offline.", { defaultMode: "encode" }],
    ["url-encoder", "url-query-decoder", "URL Query String Decoder", "Decode encoded URLs and query parameters locally.", { defaultMode: "decode" }],
    ["url-encoder", "utm-link-decoder", "UTM Link Decoder", "Inspect encoded marketing UTM links cleanly offline.", { defaultMode: "decode" }],
    ["jwt-decoder", "jwt-token-inspector", "JWT Token Inspector (Private)", "Decode JWT header, payload, and expiry without leaking tokens online.", {}],
    ["jwt-decoder", "oauth-id-token-decoder", "OAuth / OIDC Token Decoder", "Inspect Auth0, Firebase, or Google ID tokens strictly locally.", {}],
    ["jwt-decoder", "bearer-token-debugger", "Bearer Token Debugger", "Decode Bearer JWT claims safely in browser RAM.", {}],
    ["regex-tester", "regex-email-tester", "Email Regex Tester", "Test and debug email validation regular expressions offline.", {}],
    ["regex-tester", "regex-phone-tester", "Phone Number Regex Tester", "Verify international phone regex patterns locally.", {}],
    ["regex-tester", "regex-url-tester", "URL Regex Tester", "Test URL extraction and validation regex patterns offline.", {}],
    ["regex-tester", "javascript-regex-debugger", "JavaScript RegExp Debugger", "Highlight live regex matches and capture groups locally.", {}],
    ["markdown-preview", "github-readme-previewer", "GitHub README Markdown Previewer", "Preview README.md formatting and export clean HTML offline.", {}],
    ["markdown-preview", "markdown-to-html-converter", "Markdown to HTML Converter", "Convert Markdown articles to clean HTML snippets locally.", {}],
    ["text-diff", "code-diff-checker-offline", "Code Diff Checker Offline", "Compare two code snippets side-by-side without uploading proprietary code.", {}],
    ["text-diff", "config-file-diff-checker", "Config & ENV Diff Checker", "Spot differences between .env or JSON config files locally.", {}],
    ["text-diff", "contract-text-diff-checker", "Contract Clause Diff Checker", "Compare two text drafts to spot every edited word offline.", {}],
    ["number-base-converter", "decimal-to-binary-converter", "Decimal to Binary Converter", "Convert base-10 numbers into binary instantly offline.", { defaultMode: "dec" }],
    ["number-base-converter", "binary-to-decimal-converter", "Binary to Decimal Converter", "Convert binary (base-2) strings to decimal accurately.", { defaultMode: "bin" }],
    ["number-base-converter", "decimal-to-hex-converter", "Decimal to Hex Converter", "Convert decimal integers into hexadecimal (base-16).", { defaultMode: "dec" }],
    ["number-base-converter", "hex-to-decimal-converter", "Hex to Decimal Converter", "Convert hexadecimal values into decimal offline.", { defaultMode: "hex" }],
    ["number-base-converter", "binary-to-hex-converter", "Binary to Hex Converter", "Convert binary bitstreams directly into hex values.", { defaultMode: "bin" }],
    ["number-base-converter", "hex-to-binary-converter", "Hex to Binary Converter", "Convert hex strings into exact binary bits offline.", { defaultMode: "hex" }],
    ["number-base-converter", "octal-to-decimal-converter", "Octal to Decimal Converter", "Convert Unix octal (base-8) numbers to decimal locally.", { defaultMode: "oct" }],
    ["number-base-converter", "ascii-text-to-binary", "Text to Binary / ASCII Converter", "Convert plain text into binary & hex ASCII codes offline.", { defaultMode: "text" }],
    ["color-converter", "hex-to-rgb-converter", "HEX to RGB Color Converter", "Convert CSS HEX color codes into RGB & HSL instantly.", {}],
    ["color-converter", "rgb-to-hex-converter", "RGB to HEX Color Converter", "Convert RGB values into exact CSS HEX color codes.", {}],
    ["color-converter", "hsl-to-hex-converter", "HSL to HEX Color Converter", "Convert HSL colors into HEX and RGB formats locally.", {}],
    ["color-converter", "css-color-palette-picker", "CSS Color Code Picker", "Pick colors and copy HEX, RGB, and HSL values offline.", {}],
    ["case-converter", "camelcase-converter", "camelCase Text Converter", "Convert variable names and titles to camelCase offline.", {}],
    ["case-converter", "snake-case-converter", "snake_case Text Converter", "Convert text and keys into clean snake_case locally.", {}],
    ["case-converter", "kebab-case-converter", "kebab-case Text Converter", "Convert titles into hyphenated kebab-case strings.", {}],
    ["case-converter", "pascal-case-converter", "PascalCase Converter", "Convert class names and labels into PascalCase offline.", {}],
    ["case-converter", "title-case-headline-converter", "Title Case Headline Converter", "Format blog titles and essays into crisp Title Case.", {}],
    ["case-converter", "uppercase-to-lowercase", "UPPERCASE to lowercase Converter", "Fix accidental Caps Lock text in one click locally.", {}],
    ["case-converter", "remove-extra-spaces-tool", "Remove Extra Spaces & Blank Lines", "Clean messy copied text by stripping extra whitespace offline.", {}],
    ["word-counter", "blog-post-word-counter", "Blog Post Word & Read-Time Counter", "Count words, paragraphs, and reading time for blog articles.", {}],
    ["word-counter", "meta-description-length-checker", "SEO Meta Description Length Checker", "Verify SEO title (60 char) and meta description (160 char) limits.", {}],
    ["word-counter", "linkedin-post-character-counter", "LinkedIn Post Character Counter", "Track LinkedIn 3,000-character limit and hook length offline.", {}],
    ["word-counter", "twitter-x-character-counter", "X / Twitter Character Counter", "Check 280-character post limits instantly offline.", {}],
    ["word-counter", "resume-word-count-checker", "Resume Word Count Checker", "Check ideal 1-page resume word count privately.", {}],
    ["word-counter", "sms-segment-character-counter", "SMS Character & Segment Counter", "Check 160-character SMS limits locally.", {}],
    ["text-studio", "seo-url-slug-generator", "SEO URL Slug Generator", "Turn article headlines into clean, SEO-friendly URL slugs.", { defaultAction: "slug" }],
    ["text-studio", "alphabetical-line-sorter", "Alphabetical Line Sorter", "Sort lists A–Z or Z–A and remove duplicates offline.", { defaultAction: "sort" }],
    ["text-studio", "email-address-extractor", "Email Address Extractor", "Extract all email addresses from pasted text locally.", { defaultAction: "emails" }],
    ["text-studio", "url-link-extractor", "URL & Link Extractor", "Pull every HTTP/HTTPS URL out of logs or documents offline.", { defaultAction: "urls" }],
    ["text-studio", "morse-code-translator", "Morse Code Translator Offline", "Convert text to Morse code signals locally.", { defaultAction: "morse" }],
    ["text-studio", "rot13-cipher-encoder", "ROT13 Cipher Encoder / Decoder", "Apply instant ROT13 letter substitution offline.", { defaultAction: "rot13" }],
    ["text-studio", "reverse-text-generator", "Reverse Text & Words Tool", "Flip characters or reverse line order instantly.", { defaultAction: "reverse" }],
    ["text-studio", "lorem-ipsum-placeholder-generator", "Lorem Ipsum Placeholder Generator", "Generate clean placeholder paragraphs for UI mockups offline.", { defaultAction: "lorem" }],
    ["math-stats-calculator", "mean-median-mode-calculator", "Mean, Median & Sum Calculator", "Compute instant descriptive statistics from number lists offline.", { defaultMode: "stats" }],
    ["math-stats-calculator", "screen-aspect-ratio-calculator", "Screen & Video Aspect Ratio Calculator", "Calculate 16:9, 4:3, 9:16, and custom pixel aspect ratios.", { defaultMode: "ratio" }],
    ["math-stats-calculator", "prime-number-checker-offline", "Prime Number & Factor Checker", "Check primality and find prime factors locally.", { defaultMode: "prime" }],
    ["calorie-tdee-calculator", "daily-calorie-deficit-calculator", "Daily Calorie Deficit Calculator", "Estimate maintenance TDEE and weight-loss calorie targets locally.", {}],
    ["calorie-tdee-calculator", "daily-protein-intake-calculator", "Daily Protein Intake Calculator", "Calculate optimal daily protein grams privately.", {}],
    ["calorie-tdee-calculator", "daily-water-intake-calculator", "Daily Water Intake Calculator", "Calculate recommended daily hydration in liters offline.", {}],
    ["bmi-calculator", "metric-bmi-calculator", "Metric BMI Calculator (kg / cm)", "Calculate Body Mass Index using kilograms and centimeters privately.", {}],
    ["age-date-calculator", "exact-age-in-days-calculator", "Exact Age in Days Calculator", "Find your exact age in years, months, weeks, and days offline.", {}],
    ["age-date-calculator", "days-between-dates-calculator", "Days Between Two Dates Calculator", "Count exact calendar days between any two dates locally.", {}],
    ["age-date-calculator", "workdays-duration-calculator", "Project Duration Date Calculator", "Calculate total days and weeks for project deadlines offline.", {}],
  ];
  for (const [base, slug, name, desc, cfg] of devPresets) {
    add(buildExactPreset(base, slug, name, desc, cfg));
  }

  // 11. MORE EXACT PDF WORKFLOW PRESETS (Merge, Split, Rotate, Watermark, Protect, Unlock, Sign, Redact — ~45 exact presets)
  const pdfWorkflowPresets: [string, string, string, string, Record<string, string | number | boolean>][] = [
    ["merge-pdf", "merge-bank-statements-pdf", "Merge Bank Statements PDF", "Combine monthly bank statement PDFs into one file without uploading.", {}],
    ["merge-pdf", "merge-resume-and-cover-letter", "Merge Resume & Cover Letter PDF", "Combine CV, cover letter, and certificates into one job application PDF.", {}],
    ["merge-pdf", "merge-tax-documents-pdf", "Merge Tax Documents PDF", "Combine W-2, 1099, or Form 16 PDFs privately on your device.", {}],
    ["merge-pdf", "merge-invoices-into-one-pdf", "Merge Invoices into One PDF", "Combine monthly client invoices into a single accounting PDF.", {}],
    ["merge-pdf", "merge-scanned-pages-pdf", "Merge Scanned Pages into PDF", "Stitch separate scanned PDF pages into one clean document.", {}],
    ["split-pdf", "extract-single-page-from-pdf", "Extract Single Page from PDF", "Pull out any exact page from a large PDF locally.", {}],
    ["split-pdf", "split-pdf-into-individual-pages", "Split PDF into Individual Pages", "Separate every PDF page into its own file in one ZIP offline.", {}],
    ["split-pdf", "split-bank-statement-pages", "Split Bank Statement Pages", "Extract specific statement pages without uploading financial data.", {}],
    ["organize-pdf", "delete-pages-from-pdf", "Delete Pages from PDF Offline", "Remove unwanted blank or cover pages from any PDF locally.", {}],
    ["organize-pdf", "reorder-pdf-pages-offline", "Reorder PDF Pages Offline", "Drag and rearrange PDF pages in any order in browser RAM.", {}],
    ["rotate-pdf", "rotate-pdf-90-degrees", "Rotate PDF 90 Degrees Offline", "Fix sideways scanned PDF pages permanently in seconds.", {}],
    ["rotate-pdf", "rotate-pdf-180-degrees", "Flip Upside-Down PDF (180°)", "Fix upside-down scanned PDFs locally without uploading.", {}],
    ["crop-pdf", "crop-shipping-label-4x6", "Crop 4×6 Shipping Label PDF", "Trim Amazon, Flipkart, UPS, or USPS A4 labels to 4×6 thermal size.", { top: 4, bottom: 48, left: 4, right: 48 }],
    ["crop-pdf", "trim-pdf-white-margins", "Trim PDF White Margins", "Crop excess white borders from academic papers and ebooks.", { top: 8, bottom: 8, left: 8, right: 8 }],
    ["watermark-pdf", "watermark-pdf-draft", "Stamp DRAFT Watermark on PDF", "Add a diagonal DRAFT watermark to proposal or contract PDFs.", { defaultText: "DRAFT", defaultColor: "#64748b" }],
    ["watermark-pdf", "watermark-pdf-confidential", "Stamp CONFIDENTIAL on PDF", "Stamp a red CONFIDENTIAL watermark across every page locally.", { defaultText: "CONFIDENTIAL", defaultColor: "#dc2626" }],
    ["watermark-pdf", "watermark-pdf-copy", "Stamp COPY Watermark on PDF", "Mark documents with a clean COPY watermark offline.", { defaultText: "COPY", defaultColor: "#2563eb" }],
    ["watermark-pdf", "watermark-pdf-sample", "Stamp SAMPLE Watermark on PDF", "Protect portfolio or template PDFs with a SAMPLE stamp.", { defaultText: "SAMPLE", defaultColor: "#4f46e5" }],
    ["watermark-pdf", "watermark-pdf-for-kyc-only", "Stamp 'FOR KYC ONLY' on ID PDF", "Safely watermark Aadhaar, PAN, or passport PDFs with purpose text locally.", { defaultText: "FOR KYC VERIFICATION ONLY", defaultColor: "#dc2626" }],
    ["page-numbers", "add-bates-page-numbers-pdf", "Add Page Numbers to Legal PDF", "Stamp clean page numbers on contracts, briefs, and theses offline.", {}],
    ["sign-pdf", "sign-offer-letter-pdf", "Sign Offer Letter PDF Offline", "Draw or type your signature on job offer letters locally.", {}],
    ["sign-pdf", "sign-rental-agreement-pdf", "Sign Rental Agreement PDF", "Sign lease and tenancy PDFs privately without cloud accounts.", {}],
    ["sign-pdf", "sign-nda-contract-pdf", "Sign NDA & Contract PDF", "Sign confidential business NDAs directly inside your browser.", {}],
    ["redact-pdf", "redact-bank-statement-pdf", "Redact Bank Statement PDF", "Permanently black out account numbers & balances before sharing.", {}],
    ["redact-pdf", "redact-ssn-tax-return-pdf", "Redact SSN / PAN on Tax Return", "Burn permanent black redaction boxes over sensitive IDs locally.", {}],
    ["redact-pdf", "redact-medical-record-pdf", "Redact Medical Record PDF", "Permanently hide personal health identifiers offline.", {}],
    ["protect-pdf", "password-protect-tax-return", "Password Protect Tax Return PDF", "Encrypt tax returns with real AES-256 locally in your browser.", {}],
    ["protect-pdf", "password-protect-salary-slip", "Password Protect Salary Slip PDF", "Lock payslips and offer letters with AES-256 encryption offline.", {}],
    ["protect-pdf", "aes-256-pdf-encryptor", "AES-256 PDF Encryptor Offline", "Apply strong AES-256 password encryption with zero uploads.", {}],
    ["unlock-pdf", "unlock-bank-statement-pdf", "Unlock Bank Statement PDF", "Remove the password from your own bank statement PDF locally.", {}],
    ["unlock-pdf", "unlock-aadhaar-epdf-offline", "Unlock e-Aadhaar / Statement PDF", "Decrypt password-protected PDFs locally using your password.", {}],
    ["pdf-to-image", "pdf-to-hd-png-converter", "PDF to HD PNG Converter", "Render every PDF page into crisp lossless PNGs offline.", { defaultFormat: "png" }],
    ["pdf-to-image", "pdf-to-jpg-high-quality", "PDF to High-Quality JPG", "Convert PDF pages into crisp JPG images locally in one ZIP.", { defaultFormat: "jpeg" }],
    ["strip-exif", "remove-gps-from-iphone-photos", "Remove GPS from iPhone Photos", "Strip home GPS coordinates & EXIF data from iPhone photos offline.", {}],
    ["strip-exif", "remove-exif-from-android-photos", "Remove EXIF from Android Photos", "Clean camera model & location metadata from Android photos locally.", {}],
    ["strip-exif", "clean-photo-metadata-for-craigslist", "Clean Photo Metadata Before Selling", "Strip home address GPS from photos before posting on marketplaces.", {}],
    ["convert-image", "heic-webp-to-jpg-converter", "WebP / PNG to JPG Converter", "Convert WebP and PNG graphics into universal JPG files offline.", { defaultFormat: "jpeg" }],
    ["convert-image", "jpg-to-webp-optimizer", "JPG to WebP Optimizer", "Convert heavy JPG images into lightweight WebP for faster websites.", { defaultFormat: "webp" }],
    ["convert-image", "png-to-webp-optimizer", "PNG to WebP Optimizer", "Convert PNG screenshots into compact WebP locally.", { defaultFormat: "webp" }],
  ];
  for (const [base, slug, name, desc, cfg] of pdfWorkflowPresets) {
    add(buildExactPreset(base, slug, name, desc, cfg));
  }

  return out;
}
