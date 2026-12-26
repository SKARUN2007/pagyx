export interface GuideArticle {
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  ctaToolSlug: string;
  ctaLabel: string;
  sections: { heading: string; body: string }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "redact-bank-statement-tax-return",
    title: "How to Permanently Redact a Bank Statement or Tax Return Before Sharing",
    excerpt:
      "Drawing a black rectangle in a basic PDF viewer doesn't actually hide your SSN or account number. Learn how pixel-flattened redaction destroys sensitive text permanently.",
    readTime: "3 min read",
    ctaToolSlug: "redact-pdf",
    ctaLabel: "Open Offline Redact PDF",
    sections: [
      {
        heading: "Why ordinary black boxes can still be copied",
        body: "Many free PDF editors simply place a black shape on top of your text as a separate annotation layer. Anyone who receives the file can click and drag to copy the hidden account number right underneath—or delete the rectangle in seconds.",
      },
      {
        heading: "How true pixel-flattened redaction works",
        body: "To safely share a bank statement for a rental application or visa, the redacted page must be rasterized with the black boxes permanently burned into the pixel buffer. Once flattened, the underlying characters no longer exist anywhere in the file.",
      },
      {
        heading: "Why you should redact offline",
        body: "Uploading an unredacted bank statement or tax return to a cloud PDF site defeats the purpose of redacting it. With Pagyx Redact PDF, your document stays strictly in browser memory—0 bytes are uploaded, and your redacted PDF downloads immediately.",
      },
    ],
  },
  {
    slug: "strip-gps-metadata-from-photos",
    title: "Why Phone Photos Leak Your Home GPS Address (And How to Strip EXIF Metadata)",
    excerpt:
      "Every photo taken on an iPhone or Android embeds hidden EXIF tags—including exact latitude, longitude, phone model, and timestamp. Here's how to wipe them in 2 seconds.",
    readTime: "3 min read",
    ctaToolSlug: "strip-exif",
    ctaLabel: "Strip Photo GPS & EXIF Now",
    sections: [
      {
        heading: "What is hidden inside a JPG or PNG photo?",
        body: "Modern smartphones store EXIF (Exchangeable Image File Format) headers inside every photo. That data often includes your exact GPS coordinates (down to a few meters), camera lens, device model, and exact timestamp.",
      },
      {
        heading: "When photo metadata becomes a privacy risk",
        body: "While some social platforms strip EXIF automatically, emailing photos, posting on forums, uploading to classifieds, or sharing files in chat apps often preserves the original GPS coordinates—revealing where you live or work.",
      },
      {
        heading: "How to clean photos locally in seconds",
        body: "Drop your photos into Pagyx Strip Photo Metadata. Your browser redraws only the clean image pixels onto a fresh canvas and exports a spotless copy with zero EXIF, GPS, or camera tags.",
      },
    ],
  },
  {
    slug: "compress-pdf-under-200kb",
    title: "How to Compress a PDF Under 200KB for Visas, Passports & Job Portals",
    excerpt:
      "Government portals and ATS job sites often reject PDFs over 200KB or 500KB. Learn how to shrink scanned documents while keeping text sharp and readable.",
    readTime: "3 min read",
    ctaToolSlug: "compress-pdf-to-200kb",
    ctaLabel: "Compress PDF to 200KB Offline",
    sections: [
      {
        heading: "Why scanned PDFs are so large",
        body: "Phone scanner apps and office scanners save pages as uncompressed high-resolution images. A 2-page passport scan or resume with embedded fonts can easily balloon to 4MB–10MB.",
      },
      {
        heading: "Lossless vs. Target-KB Compression",
        body: "If your PDF is mostly text (like a resume exported from Word), try Lossless Optimize first to keep crisp selectable text. For scanned IDs, transcripts, or heavy images, use Balanced or Target-KB mode (200KB / 500KB) to shrink file size by 70%–90%.",
      },
      {
        heading: "Keep sensitive IDs off cloud servers",
        body: "Never upload passport scans, Aadhaar/PAN cards, or resumes to unknown compression servers. Pagyx compresses PDFs directly inside your browser so your documents never leave your device.",
      },
    ],
  },
  {
    slug: "never-paste-jwt-tokens-into-cloud-sites",
    title: "Why Developers Should Never Paste Production JWT Tokens Into Cloud Decoders",
    excerpt:
      "A single live JWT or API payload pasted into a cloud website can expose user sessions or internal claims. Here's how to decode tokens safely offline.",
    readTime: "2 min read",
    ctaToolSlug: "jwt-decoder",
    ctaLabel: "Open Offline JWT Decoder",
    sections: [
      {
        heading: "What's inside a JWT payload",
        body: "JSON Web Tokens are Base64URL-encoded—not encrypted. They frequently contain user emails, roles, organization IDs, internal scopes, and active session credentials that can be replayed before expiry.",
      },
      {
        heading: "The hidden risk of online developer tools",
        body: "Many popular online JSON formatters, JWT debuggers, and Base64 tools log requests, run third-party analytics scripts, or send payloads to backend APIs.",
      },
      {
        heading: "Debug safely in local browser memory",
        body: "Pagyx's JWT Decoder, JSON Formatter, Base64, and SHA-256 tools run 100% locally with zero network requests—even when you disconnect Wi-Fi.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
