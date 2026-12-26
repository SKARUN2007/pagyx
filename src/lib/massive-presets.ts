import { TOOLS, ToolMeta } from "@/lib/tools";

function buildPreset(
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
    longDesc: `${shortDesc} Runs 100% locally in your browser with zero uploads.`,
    seoTitle: `${name} — Free Offline Tool`,
    seoDescription: `${shortDesc} Free, instant, and private in your browser.`,
    badge: undefined,
    baseSlug,
    presetConfig,
  };
}

export function generateMassivePresets(existingSlugs: Set<string>): ToolMeta[] {
  const out: ToolMeta[] = [];
  const add = (item: ToolMeta) => {
    if (!existingSlugs.has(item.slug)) {
      existingSlugs.add(item.slug);
      out.push(item);
    }
  };

  // 1. COMPREHENSIVE UNIT CONVERTER PAIRS (~115 real pairs)
  const unitGroups: {
    cat: string;
    units: [string, string][];
  }[] = [
    {
      cat: "length",
      units: [
        ["cm", "CM"],
        ["m", "Meters"],
        ["km", "Kilometers"],
        ["in", "Inches"],
        ["ft", "Feet"],
        ["mi", "Miles"],
      ],
    },
    {
      cat: "weight",
      units: [
        ["g", "Grams"],
        ["kg", "Kilograms"],
        ["oz", "Ounces"],
        ["lbs", "Pounds"],
      ],
    },
    {
      cat: "data",
      units: [
        ["kb", "KB"],
        ["mb", "MB"],
        ["gb", "GB"],
        ["tb", "TB"],
      ],
    },
    {
      cat: "temperature",
      units: [
        ["c", "Celsius"],
        ["f", "Fahrenheit"],
        ["k", "Kelvin"],
      ],
    },
    {
      cat: "volume",
      units: [
        ["ml", "Milliliters"],
        ["l", "Liters"],
        ["gal", "Gallons"],
      ],
    },
    {
      cat: "speed",
      units: [
        ["kmh", "KM/H"],
        ["mph", "MPH"],
        ["ms", "M/S"],
      ],
    },
    {
      cat: "area",
      units: [
        ["sqm", "Sq Meters"],
        ["sqft", "Sq Feet"],
        ["acre", "Acres"],
      ],
    },
    {
      cat: "time",
      units: [
        ["sec", "Seconds"],
        ["min", "Minutes"],
        ["hr", "Hours"],
        ["day", "Days"],
      ],
    },
  ];

  for (const grp of unitGroups) {
    for (const [idA, labelA] of grp.units) {
      for (const [idB, labelB] of grp.units) {
        if (idA === idB) continue;
        add(
          buildPreset(
            "unit-converter",
            `${idA}-to-${idB}-converter`,
            `${labelA} to ${labelB} Converter`,
            `Convert ${labelA} to ${labelB} instantly offline with precision decimals.`,
            { defaultCategory: grp.cat, defaultFrom: idA, defaultTo: idB }
          )
        );
      }
    }
  }

  // 2. PDF TARGET-KB, PORTAL, COURIER, WATERMARK & WORKFLOW PRESETS (~120 tools)
  const extraPdfKb = [
    15, 20, 25, 30, 40, 60, 75, 80, 90, 120, 125, 175, 220, 240, 350, 400, 450,
    600, 700, 750, 800, 900, 1536, 4096, 8192, 10240,
  ];
  for (const kb of extraPdfKb) {
    const label = kb >= 1024 ? `${Number((kb / 1024).toFixed(1))}MB` : `${kb}KB`;
    const slugLabel = label.toLowerCase().replace(".", "-");
    add(
      buildPreset(
        "compress-pdf",
        `shrink-pdf-under-${slugLabel}`,
        `Shrink PDF Under ${label}`,
        `Auto-tuned local PDF compression to fit under ${label}.`,
        { targetKb: kb }
      )
    );
  }

  const pdfPortals = [
    ["passport-application", "Passport Application", 300],
    ["aadhaar-portal", "Aadhaar / Govt ID", 200],
    ["pan-card-upload", "PAN Card Upload", 200],
    ["driving-license", "Driving License Portal", 300],
    ["college-admission", "College Admission Portal", 500],
    ["scholarship-form", "Scholarship Application", 300],
    ["linkedin-upload", "LinkedIn Document Upload", 2048],
    ["gmail-attachment", "Gmail Attachment", 5120],
    ["outlook-attachment", "Outlook Email Attachment", 5120],
    ["discord-upload", "Discord Free Upload", 5120],
    ["slack-upload", "Slack File Upload", 5120],
    ["bank-kyc-upload", "Bank KYC Verification", 500],
    ["tax-return-filing", "Tax Return Filing", 1024],
    ["medical-portal", "Hospital & Medical Portal", 1024],
    ["insurance-claim", "Insurance Claim Upload", 1024],
    ["court-efiling", "Court E-Filing Portal", 2048],
    ["job-portal-cv", "Job Portal CV Upload", 500],
    ["indeed-resume", "Indeed Resume Upload", 500],
    ["naukri-resume", "Naukri Resume Upload", 500],
    ["workday-resume", "Workday Application PDF", 500],
  ] as const;
  for (const [slug, name, kb] of pdfPortals) {
    add(
      buildPreset(
        "compress-pdf",
        `compress-pdf-for-${slug}`,
        `Compress PDF for ${name}`,
        `Shrink PDF privately to fit ${name} upload limits.`,
        { targetKb: kb }
      )
    );
  }

  const watermarks = [
    ["approved", "APPROVED", "#059669"],
    ["sample", "SAMPLE", "#4f46e5"],
    ["void", "VOID", "#dc2626"],
    ["final", "FINAL", "#0f172a"],
    ["internal", "INTERNAL USE ONLY", "#7c3aed"],
    ["original", "ORIGINAL", "#0284c7"],
    ["urgent", "URGENT", "#e11d48"],
    ["private", "PRIVATE", "#334155"],
    ["copyright", "COPYRIGHT", "#1d4ed8"],
    ["unpaid", "UNPAID", "#dc2626"],
    ["reviewed", "REVIEWED", "#0d9488"],
    ["archived", "ARCHIVED", "#64748b"],
    ["for-review", "FOR REVIEW", "#d97706"],
    ["top-secret", "TOP SECRET", "#b91c1c"],
    ["certified", "CERTIFIED COPY", "#047857"],
    ["duplicate", "DUPLICATE", "#475569"],
  ] as const;
  for (const [slug, text, color] of watermarks) {
    add(
      buildPreset(
        "watermark-pdf",
        `watermark-${slug}-pdf`,
        `Stamp "${text}" on PDF`,
        `Add a clean "${text}" watermark across every PDF page offline.`,
        { defaultText: text, defaultColor: color }
      )
    );
  }

  const couriers = [
    ["usps-label", "USPS Shipping Label", 4, 48, 4, 4],
    ["ups-label", "UPS Shipping Label", 4, 48, 4, 4],
    ["fedex-label", "FedEx Shipping Label", 4, 46, 5, 5],
    ["dhl-label", "DHL Waybill Label", 4, 48, 4, 4],
    ["etsy-label", "Etsy Shipping Label", 4, 50, 4, 4],
    ["ebay-label", "eBay Shipping Label", 4, 48, 4, 4],
    ["shopify-label", "Shopify Thermal Label", 4, 48, 4, 4],
    ["poshmark-label", "Poshmark Shipping Label", 4, 48, 4, 4],
    ["mercari-label", "Mercari Shipping Label", 4, 48, 4, 4],
    ["royal-mail-label", "Royal Mail Label", 4, 50, 4, 4],
    ["delhivery-label", "Delhivery Label", 3, 52, 6, 6],
    ["shiprocket-label", "Shiprocket Label", 3, 50, 5, 5],
    ["pdf-margins", "Remove White PDF Margins", 8, 8, 8, 8],
    ["pdf-header-footer", "Trim PDF Header & Footer", 12, 12, 2, 2],
    ["pdf-receipt", "Crop PDF Receipt", 5, 35, 15, 15],
  ] as const;
  for (const [slug, name, top, bottom, left, right] of couriers) {
    add(
      buildPreset(
        "crop-pdf",
        `crop-${slug}`,
        `Crop ${name}`,
        `Pre-configured crop box for ${name} — fine-tune visually offline.`,
        { top, bottom, left, right }
      )
    );
  }

  const pdfWorkflows: [string, string, string, string][] = [
    ["merge-3-pdfs", "merge-pdf", "Merge 3 PDFs into One", "Combine 3 PDF files in any order locally."],
    ["merge-5-pdfs", "merge-pdf", "Merge 5 PDFs into One", "Combine 5 PDF documents into a single clean PDF."],
    ["merge-cv-and-cover-letter", "merge-pdf", "Merge CV & Cover Letter", "Combine your resume and cover letter into 1 PDF privately."],
    ["merge-bank-statements", "merge-pdf", "Merge Bank Statements", "Combine monthly bank statement PDFs without uploading."],
    ["merge-invoices", "merge-pdf", "Merge Invoice PDFs", "Combine multiple invoices into one accounting PDF."],
    ["merge-receipts-to-pdf", "merge-pdf", "Merge Expense Receipts", "Bundle receipt PDFs for reimbursement locally."],
    ["split-pdf-every-page", "split-pdf", "Burst PDF Into Single Pages", "Export every page of a PDF as separate files in a ZIP."],
    ["split-pdf-in-half", "split-pdf", "Split PDF in Half", "Divide a multi-page PDF into custom page ranges locally."],
    ["remove-first-page-pdf", "organize-pdf", "Remove First Page of PDF", "Delete cover pages from any PDF visually offline."],
    ["remove-last-page-pdf", "organize-pdf", "Remove Last Page of PDF", "Delete trailing blank or signature pages locally."],
    ["duplicate-pdf-pages", "organize-pdf", "Duplicate PDF Pages", "Clone and rearrange pages inside any PDF locally."],
    ["reverse-pdf-page-order", "organize-pdf", "Reverse PDF Page Order", "Reorder scanned PDF pages visually in your browser."],
    ["rotate-pdf-270-degrees", "rotate-pdf", "Rotate PDF 270° (Left)", "Fix sideways scans by rotating 90° counterclockwise."],
    ["sign-lease-agreement", "sign-pdf", "Sign Lease Agreement PDF", "Add your signature to rental agreements without uploading."],
    ["sign-nda-pdf", "sign-pdf", "Sign NDA PDF Offline", "Sign confidential NDAs locally in your browser."],
    ["sign-offer-letter", "sign-pdf", "Sign Job Offer Letter PDF", "Sign employment offer letters privately on your device."],
    ["sign-invoice-pdf", "sign-pdf", "Sign Invoice PDF", "Stamp your signature onto client invoices offline."],
    ["redact-medical-record", "redact-pdf", "Redact Medical Record PDF", "Permanently black out patient details locally."],
    ["redact-paystub-pdf", "redact-pdf", "Redact Paystub / Salary PDF", "Permanently hide salary or SSN on paystubs offline."],
    ["redact-tax-return-pdf", "redact-pdf", "Redact Tax Return PDF", "Permanently black out sensitive tax IDs locally."],
    ["redact-legal-contract", "redact-pdf", "Redact Legal Contract PDF", "Permanently censor confidential contract clauses offline."],
    ["redact-address-in-pdf", "redact-pdf", "Redact Home Address in PDF", "Black out home addresses permanently before sharing."],
    ["number-legal-brief-pdf", "page-numbers", "Number Legal Brief Pages", "Add clean header or footer page numbers to legal PDFs."],
    ["bates-style-page-numbers", "page-numbers", "Add Document Page Numbers", "Stamp sequential page numbers across every PDF page."],
    ["lock-bank-statement-pdf", "protect-pdf", "Lock Bank Statement PDF", "AES-256 encrypt financial statements before emailing."],
    ["lock-salary-slip-pdf", "protect-pdf", "Password Protect Salary Slip", "Encrypt payslips with AES-256 locally."],
    ["unlock-bank-statement-pdf", "unlock-pdf", "Unlock Bank Statement PDF", "Remove open password from your own bank statement locally."],
    ["unlock-credit-card-statement", "unlock-pdf", "Unlock Credit Card PDF", "Save an unlocked copy of your statement locally."],
  ];
  for (const [slug, base, name, desc] of pdfWorkflows) {
    add(buildPreset(base, slug, name, desc));
  }

  // 3. IMAGE TARGET-KB, EXACT DIMENSIONS, SOCIAL & FORMAT PRESETS (~100 tools)
  for (const kb of [10, 15, 20, 25, 30, 40, 60, 75, 80, 120, 150, 250, 300, 400, 500, 750, 1024]) {
    const label = kb >= 1024 ? "1MB" : `${kb}KB`;
    add(
      buildPreset(
        "compress-image",
        `shrink-image-to-${label.toLowerCase()}`,
        `Compress Image to ${label}`,
        `Shrink JPG, PNG & WebP photos under ${label} offline.`
      )
    );
  }

  const pixelDims = [
    [1920, 1080, "Full HD 1920×1080"],
    [1280, 720, "HD 1280×720"],
    [1200, 630, "OpenGraph 1200×630"],
    [1200, 628, "Facebook Link 1200×628"],
    [1080, 1350, "Instagram Portrait 1080×1350"],
    [1080, 566, "Instagram Landscape 1080×566"],
    [1000, 1500, "Pinterest Pin 1000×1500"],
    [2560, 1440, "YouTube Channel Banner"],
    [2000, 2000, "Amazon Product 2000×2000"],
    [2048, 2048, "Shopify Square 2048×2048"],
    [1600, 900, "16:9 Slide 1600×900"],
    [800, 800, "800×800 Square"],
    [800, 600, "800×600 Classic"],
    [640, 480, "640×480 Web"],
    [512, 512, "512×512 App Icon"],
    [500, 500, "500×500 Avatar"],
    [400, 400, "400×400 Profile"],
    [300, 300, "300×300 Thumbnail"],
    [256, 256, "256×256 Icon"],
    [192, 192, "192×192 PWA Icon"],
    [180, 180, "180×180 Apple Touch Icon"],
    [128, 128, "128×128 Discord Emoji"],
    [64, 64, "64×64 Sprite Icon"],
    [32, 32, "32×32 Favicon"],
    [16, 16, "16×16 Mini Favicon"],
  ] as const;
  for (const [w, h, label] of pixelDims) {
    add(
      buildPreset(
        "resize-image",
        `resize-image-${w}x${h}`,
        `Resize Image to ${label}`,
        `Scale any photo to ${w}×${h} pixels locally in your browser.`
      )
    );
  }

  const socialResizes = [
    ["tiktok-video-cover", "TikTok Cover Photo"],
    ["twitch-banner", "Twitch Profile Banner"],
    ["discord-avatar", "Discord Avatar"],
    ["discord-server-banner", "Discord Server Banner"],
    ["slack-custom-emoji", "Slack Custom Emoji"],
    ["etsy-listing-photo", "Etsy Listing Photo"],
    ["us-passport-2x2", "US Passport Photo (2×2 in)"],
    ["uk-passport-photo", "UK Passport Photo"],
    ["india-passport-photo", "Indian Passport Photo"],
    ["schengen-visa-photo", "Schengen Visa Photo"],
    ["pan-card-photo", "PAN Card Photo Resize"],
    ["upsc-photo-resize", "UPSC Exam Photo Resize"],
    ["ssc-photo-resize", "SSC Exam Photo Resize"],
    ["signature-photo-resize", "Signature Scan Resize"],
  ] as const;
  for (const [slug, name] of socialResizes) {
    add(
      buildPreset(
        "resize-image",
        `resize-${slug}`,
        `Resize ${name}`,
        `Resize photos for ${name} privately without uploading.`
      )
    );
  }

  const imgConverts: [string, string, "jpeg" | "png" | "webp"][] = [
    ["bmp-to-png", "BMP to PNG Converter", "png"],
    ["bmp-to-jpg", "BMP to JPG Converter", "jpeg"],
    ["gif-to-png", "GIF to PNG Converter", "png"],
    ["gif-to-jpg", "GIF to JPG Converter", "jpeg"],
    ["gif-to-webp", "GIF to WebP Converter", "webp"],
    ["jpeg-to-png", "JPEG to PNG Converter", "png"],
    ["jpeg-to-webp", "JPEG to WebP Converter", "webp"],
    ["png-to-jpeg", "PNG to JPEG Converter", "jpeg"],
    ["webp-to-jpeg", "WebP to JPEG Converter", "jpeg"],
    ["ico-to-png", "ICO to PNG Converter", "png"],
  ];
  for (const [slug, name, fmt] of imgConverts) {
    add(
      buildPreset(
        "convert-image",
        slug,
        name,
        `Bulk ${name} running 100% locally in your browser.`,
        { defaultFormat: fmt }
      )
    );
  }

  const exifPresets = [
    ["strip-iphone-photo-metadata", "Strip iPhone Photo EXIF & GPS"],
    ["strip-android-photo-metadata", "Strip Android Photo EXIF & GPS"],
    ["remove-camera-info-from-jpg", "Remove Camera Info from JPG"],
    ["clean-photo-before-posting", "Clean Photo Metadata Before Posting"],
    ["remove-date-taken-from-photo", "Remove Timestamp from Photo"],
  ] as const;
  for (const [slug, name] of exifPresets) {
    add(
      buildPreset(
        "strip-exif",
        slug,
        name,
        `Erase hidden GPS & camera metadata locally in your browser.`
      )
    );
  }

  // 4. QR CODE USE-CASE PRESETS (~24 tools)
  const qrUses: [string, string, "url" | "wifi" | "whatsapp" | "text"][] = [
    ["restaurant-menu-qr", "Restaurant Menu QR Generator", "url"],
    ["instagram-qr-code", "Instagram Profile QR Generator", "url"],
    ["youtube-channel-qr", "YouTube Channel QR Generator", "url"],
    ["linkedin-profile-qr", "LinkedIn Profile QR Generator", "url"],
    ["tiktok-profile-qr", "TikTok Profile QR Generator", "url"],
    ["google-review-qr", "Google Review QR Generator", "url"],
    ["business-card-qr", "Business Card QR Generator", "url"],
    ["portfolio-link-qr", "Portfolio Website QR Generator", "url"],
    ["event-ticket-qr", "Event Check-in QR Generator", "text"],
    ["guest-wifi-qr", "Guest Wi-Fi QR Code Maker", "wifi"],
    ["office-wifi-qr", "Office Wi-Fi QR Code Maker", "wifi"],
    ["airbnb-wifi-qr", "Airbnb Wi-Fi QR Card Maker", "wifi"],
    ["cafe-wifi-qr", "Cafe Wi-Fi QR Code Maker", "wifi"],
    ["whatsapp-business-qr", "WhatsApp Business QR Maker", "whatsapp"],
    ["whatsapp-support-qr", "WhatsApp Support Chat QR", "whatsapp"],
    ["plain-text-qr", "Plain Text QR Code Generator", "text"],
    ["email-link-qr", "Email Address QR Generator", "text"],
    ["phone-number-qr", "Phone Call QR Code Generator", "text"],
    ["sms-message-qr", "SMS Text QR Code Generator", "text"],
    ["upi-payment-qr", "UPI / Payment Link QR Maker", "url"],
    ["paypal-link-qr", "PayPal.me QR Code Generator", "url"],
    ["app-store-qr", "App Download QR Generator", "url"],
    ["pdf-link-qr", "Document Link QR Generator", "url"],
    ["zoom-meeting-qr", "Meeting Link QR Generator", "url"],
  ];
  for (const [slug, name, mode] of qrUses) {
    add(
      buildPreset(
        "qr-generator",
        slug,
        name,
        `Create permanent, zero-tracking PNG & SVG QR codes offline.`,
        { defaultMode: mode }
      )
    );
  }

  // 5. FINANCE, INVESTMENT, SALARY & LOAN PRESETS (~45 tools)
  const finPresets: [string, string, "compound" | "sip" | "roi" | "salary"][] = [
    ["compound-interest-calculator", "Compound Interest Calculator", "compound"],
    ["sip-return-calculator", "SIP Mutual Fund Calculator", "sip"],
    ["monthly-sip-planner", "Monthly SIP Wealth Planner", "sip"],
    ["retirement-corpus-calculator", "Retirement Corpus Calculator", "sip"],
    ["roi-calculator", "Investment ROI Calculator", "roi"],
    ["cagr-calculator", "CAGR Annual Return Calculator", "roi"],
    ["stock-return-calculator", "Stock Return & CAGR Calculator", "roi"],
    ["crypto-roi-calculator", "Crypto ROI Calculator", "roi"],
    ["fd-maturity-calculator", "Fixed Deposit (FD) Calculator", "compound"],
    ["savings-growth-calculator", "Savings Account Growth Calculator", "compound"],
    ["inflation-growth-calculator", "Future Value Calculator", "compound"],
    ["annual-to-monthly-salary", "Annual to Monthly Salary Calculator", "salary"],
    ["annual-to-hourly-rate", "Salary to Hourly Rate Calculator", "salary"],
    ["freelance-hourly-calculator", "Freelance Rate Breakdown", "salary"],
    ["weekly-pay-calculator", "Annual to Weekly Pay Calculator", "salary"],
  ];
  for (const [slug, name, mode] of finPresets) {
    add(
      buildPreset(
        "finance-calculator",
        slug,
        name,
        `Private offline ${name} — zero sign-ups or data tracking.`,
        { defaultMode: mode }
      )
    );
  }

  const loanPresets: [string, string, number, number, number][] = [
    ["mortgage-payment-calculator", "Mortgage Payment Calculator", 400000, 6.5, 30],
    ["auto-loan-calculator", "Auto Loan Monthly Calculator", 35000, 7.2, 5],
    ["student-loan-calculator", "Student Loan EMI Calculator", 45000, 5.5, 10],
    ["business-loan-calculator", "Business Loan EMI Calculator", 100000, 9.5, 5],
    ["bike-loan-emi-calculator", "Two-Wheeler Loan EMI Calculator", 5000, 10.0, 3],
    ["education-loan-emi", "Education Loan EMI Calculator", 25000, 8.0, 7],
    ["gold-loan-emi-calculator", "Gold Loan EMI Calculator", 15000, 9.0, 2],
    ["equipment-loan-calculator", "Equipment Financing Calculator", 50000, 8.5, 4],
  ];
  for (const [slug, name, p, r, y] of loanPresets) {
    add(
      buildPreset(
        "loan-emi-calculator",
        slug,
        name,
        `Estimate monthly payments and total interest privately.`,
        { defaultPrincipal: p, defaultRate: r, defaultYears: y }
      )
    );
  }

  const pctPresets: [string, string, "percent" | "discount" | "tax" | "margin"][] = [
    ["sales-tax-calculator", "Sales Tax Calculator", "tax"],
    ["reverse-discount-calculator", "Black Friday Discount Calculator", "discount"],
    ["ecommerce-margin-calculator", "E-Commerce Profit Margin", "margin"],
    ["amazon-fba-margin-calc", "Amazon Seller Margin Calculator", "margin"],
    ["shopify-profit-calculator", "Shopify Profit Margin Calculator", "margin"],
    ["percentage-increase-calc", "Percentage Increase Calculator", "percent"],
    ["commission-calculator", "Sales Commission Calculator", "percent"],
    ["freelance-tax-estimator", "Freelance Tax Estimator", "tax"],
  ];
  for (const [slug, name, mode] of pctPresets) {
    add(
      buildPreset(
        "percentage-calculator",
        slug,
        name,
        `Instant offline ${name} in your browser.`,
        { defaultMode: mode }
      )
    );
  }

  // 6. HEALTH, FITNESS & DATE PRESETS (~20 tools)
  const healthPresets = [
    ["daily-calorie-calculator", "Daily Calorie Needs (TDEE)"],
    ["bmr-calculator", "Basal Metabolic Rate (BMR)"],
    ["water-intake-calculator", "Daily Water Intake Calculator"],
    ["protein-intake-calculator", "Daily Protein Intake Calculator"],
    ["weight-loss-calorie-calc", "Weight Loss Calorie Estimator"],
    ["muscle-gain-calorie-calc", "Lean Bulk Calorie Estimator"],
    ["macro-calorie-estimator", "Fitness Calorie & Hydration Calc"],
  ] as const;
  for (const [slug, name] of healthPresets) {
    add(
      buildPreset(
        "calorie-tdee-calculator",
        slug,
        name,
        `Calculate ${name} strictly on your device with zero tracking.`
      )
    );
  }

  const bmiPresets = [
    ["healthy-weight-calculator", "Healthy Weight Range Calculator"],
    ["adult-bmi-checker", "Adult BMI Checker"],
    ["metric-bmi-calculator", "Metric BMI Calculator (kg/cm)"],
  ] as const;
  for (const [slug, name] of bmiPresets) {
    add(buildPreset("bmi-calculator", slug, name, `Private offline ${name}.`));
  }

  const datePresets = [
    ["exact-age-calculator", "Exact Age Calculator"],
    ["birthday-countdown-calc", "Days Until Date Calculator"],
    ["project-duration-calculator", "Project Days & Weeks Calculator"],
    ["work-experience-calculator", "Work Experience Duration Calc"],
    ["pregnancy-weeks-calculator", "Weeks Between Dates Calculator"],
  ] as const;
  for (const [slug, name] of datePresets) {
    add(buildPreset("age-date-calculator", slug, name, `Offline ${name}.`));
  }

  // 7. MATH, STATS, NUMBER BASE & TIMEZONE PRESETS (~55 tools)
  const mathPresets: [string, string, "stats" | "ratio" | "prime"][] = [
    ["average-calculator", "Mean & Average Calculator", "stats"],
    ["median-calculator", "Median Value Calculator", "stats"],
    ["sum-of-numbers-calculator", "Sum of Numbers Calculator", "stats"],
    ["video-aspect-ratio-calc", "Video Aspect Ratio Calculator", "ratio"],
    ["screen-aspect-ratio-calc", "Screen Resolution Ratio Calc", "ratio"],
    ["image-aspect-ratio-calc", "Image Aspect Ratio Finder", "ratio"],
    ["prime-number-checker", "Prime Number Checker", "prime"],
  ];
  for (const [slug, name, mode] of mathPresets) {
    add(
      buildPreset("math-stats-calculator", slug, name, `Instant offline ${name}.`, {
        defaultMode: mode,
      })
    );
  }

  const basePresets: [string, string, "dec" | "bin" | "hex" | "oct" | "text"][] = [
    ["binary-to-decimal", "Binary to Decimal Converter", "bin"],
    ["decimal-to-binary", "Decimal to Binary Converter", "dec"],
    ["hex-to-decimal", "Hex to Decimal Converter", "hex"],
    ["decimal-to-hex", "Decimal to Hex Converter", "dec"],
    ["binary-to-hex", "Binary to Hex Converter", "bin"],
    ["hex-to-binary", "Hex to Binary Converter", "hex"],
    ["octal-to-decimal", "Octal to Decimal Converter", "oct"],
    ["decimal-to-octal", "Decimal to Octal Converter", "dec"],
    ["text-to-binary", "Text to Binary Converter", "text"],
    ["binary-to-text", "Binary to ASCII Text Decoder", "bin"],
    ["text-to-hex", "Text to Hexadecimal Converter", "text"],
    ["text-to-ascii", "Text to ASCII Codes Converter", "text"],
  ];
  for (const [slug, name, mode] of basePresets) {
    add(
      buildPreset("number-base-converter", slug, name, `Offline ${name}.`, {
        defaultMode: mode,
      })
    );
  }

  const tzPresets: [string, string, string][] = [
    ["epoch-to-date", "Unix Epoch to Date Converter", "UTC"],
    ["utc-to-ist-converter", "UTC to IST (India) Converter", "Asia/Kolkata"],
    ["utc-to-est-converter", "UTC to EST (New York) Converter", "America/New_York"],
    ["utc-to-pst-converter", "UTC to PST (Los Angeles) Converter", "America/Los_Angeles"],
    ["utc-to-gmt-converter", "UTC to London (GMT/BST)", "Europe/London"],
    ["utc-to-cet-converter", "UTC to Europe (CET) Converter", "Europe/Berlin"],
    ["utc-to-gst-converter", "UTC to Dubai (GST) Converter", "Asia/Dubai"],
    ["utc-to-sgt-converter", "UTC to Singapore (SGT) Converter", "Asia/Singapore"],
    ["utc-to-jst-converter", "UTC to Tokyo (JST) Converter", "Asia/Tokyo"],
    ["utc-to-aest-converter", "UTC to Sydney (AEST) Converter", "Australia/Sydney"],
    ["est-to-ist-converter", "EST to IST Timezone Converter", "Asia/Kolkata"],
    ["pst-to-ist-converter", "PST to IST Timezone Converter", "Asia/Kolkata"],
    ["ist-to-est-converter", "IST to EST Timezone Converter", "America/New_York"],
    ["ist-to-pst-converter", "IST to PST Timezone Converter", "America/Los_Angeles"],
    ["london-to-ist-converter", "London to IST Time Converter", "Asia/Kolkata"],
    ["dubai-to-ist-converter", "Dubai to IST Time Converter", "Asia/Kolkata"],
  ];
  for (const [slug, name, zone] of tzPresets) {
    add(
      buildPreset("timestamp-converter", slug, name, `Instant offline ${name}.`, {
        defaultZone: zone,
      })
    );
  }

  // 8. TEXT STUDIO, SECURITY & DEVELOPER PRESETS (~45 tools)
  const textStudioPresets: [
    string,
    string,
    "slug" | "reverse" | "sort" | "emails" | "urls" | "morse" | "rot13" | "lorem"
  ][] = [
    ["url-slug-generator", "URL Slug Generator", "slug"],
    ["seo-slug-maker", "SEO Friendly Slug Maker", "slug"],
    ["reverse-text-generator", "Reverse Text Generator", "reverse"],
    ["backwards-text-maker", "Backwards Text Converter", "reverse"],
    ["alphabetical-line-sorter", "Sort Lines Alphabetically (A–Z)", "sort"],
    ["list-sorter-offline", "Offline List Sorter", "sort"],
    ["email-extractor-offline", "Extract Emails from Text", "emails"],
    ["url-link-extractor", "Extract URLs from Text", "urls"],
    ["morse-code-translator", "Text to Morse Code Translator", "morse"],
    ["rot13-cipher-tool", "ROT13 Cipher Encoder/Decoder", "rot13"],
    ["lorem-ipsum-generator", "Lorem Ipsum Placeholder Text", "lorem"],
  ];
  for (const [slug, name, action] of textStudioPresets) {
    add(
      buildPreset("text-studio", slug, name, `Fast offline ${name} in your browser.`, {
        defaultAction: action,
      })
    );
  }

  const securityDevPresets: [string, string, string][] = [
    ["wifi-password-generator", "password-generator", "Strong Wi-Fi Password Generator"],
    ["api-key-generator", "password-generator", "Random API Secret Generator"],
    ["pin-code-generator", "password-generator", "Secure Random String Maker"],
    ["sha384-hash-generator", "hash-generator", "SHA-384 Hash Generator"],
    ["verify-iso-checksum", "hash-generator", "Verify ISO / Download Checksum"],
    ["guid-generator-bulk", "uuid-generator", "Bulk GUID Generator"],
    ["random-uuid-v4", "uuid-generator", "Random UUID v4 Generator"],
    ["uppercase-uuid-generator", "uuid-generator", "Uppercase UUID Generator"],
    ["jwt-payload-inspector", "jwt-decoder", "JWT Payload Inspector"],
    ["oauth-token-decoder", "jwt-decoder", "OAuth2 Token Decoder"],
    ["json-beautifier", "json-formatter", "JSON Beautifier & Pretty Print"],
    ["api-response-formatter", "json-formatter", "API JSON Response Formatter"],
    ["csv-spreadsheet-to-json", "csv-to-json", "Spreadsheet CSV to JSON"],
    ["code-diff-checker", "text-diff", "Compare Two Code Snippets"],
    ["document-diff-checker", "text-diff", "Compare Two Text Documents"],
    ["javascript-regex-tester", "regex-tester", "JavaScript Regex Debugger"],
    ["email-regex-tester", "regex-tester", "Email Pattern Regex Tester"],
    ["markdown-to-html-converter", "markdown-preview", "Markdown to HTML Exporter"],
    ["readme-to-html", "markdown-preview", "README Markdown to HTML"],
    ["css-color-picker", "color-converter", "CSS Color Picker & Converter"],
    ["tailwind-hex-converter", "color-converter", "HEX / RGB / HSL Converter"],
    ["essay-word-counter", "word-counter", "Essay Word & Paragraph Counter"],
    ["twitter-character-counter", "word-counter", "X / Twitter Character Counter"],
    ["linkedin-post-counter", "word-counter", "LinkedIn Post Character Counter"],
    ["sentence-counter", "word-counter", "Sentence & Word Counter"],
    ["query-string-encoder", "url-encoder", "Query String URL Encoder"],
    ["svg-to-base64", "base64-tool", "SVG to Base64 Data URI"],
    ["png-to-base64", "base64-tool", "PNG to Base64 Data URI"],
  ];
  for (const [slug, base, name] of securityDevPresets) {
    add(
      buildPreset(
        base,
        slug,
        name,
        `100% offline ${name} running locally in your browser.`
      )
    );
  }

  return out;
}
