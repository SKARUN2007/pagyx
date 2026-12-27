"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "@cantoo/pdf-lib";
import { Download, Plus, Trash2, CheckCircle2, ImagePlus } from "lucide-react";
import { downloadBytes } from "@/lib/pdf-utils";

type TemplateTab =
  | "invoice"
  | "resume"
  | "receipt"
  | "quote"
  | "cover"
  | "nda"
  | "certificate"
  | "rent";

interface LineItem {
  desc: string;
  qty: number;
  price: number;
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "").padEnd(6, "0");
  const n = parseInt(clean, 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

function wrapText(text: string, maxChars: number): string[] {
  const out: string[] = [];
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim()) {
      out.push("");
      continue;
    }
    let cur = "";
    for (const w of raw.split(" ")) {
      if ((cur + " " + w).length > maxChars) {
        if (cur) out.push(cur.trim());
        cur = w;
      } else {
        cur = cur ? `${cur} ${w}` : w;
      }
    }
    if (cur.trim()) out.push(cur.trim());
  }
  return out;
}

export function TemplateBuilders() {
  const [tab, setTab] = useState<TemplateTab>("invoice");
  const [doneMsg, setDoneMsg] = useState<string | null>(null);
  const [accentHex, setAccentHex] = useState("#4f46e5");

  // Invoice & Quote shared state
  const [logoBytes, setLogoBytes] = useState<{ type: "png" | "jpg"; data: ArrayBuffer; name: string } | null>(null);
  const [bizName, setBizName] = useState("Acme Design Studio");
  const [clientName, setClientName] = useState("Northstar Corp");
  const [invNum, setInvNum] = useState("INV-2026-001");
  const [dueDate, setDueDate] = useState("2027-01-15");
  const [currency, setCurrency] = useState("$");
  const [taxPct, setTaxPct] = useState(10);
  const [discountPct, setDiscountPct] = useState(0);
  const [invNotes, setInvNotes] = useState("Thank you for your business! Payment via Bank Transfer / UPI.");
  const [items, setItems] = useState<LineItem[]>([
    { desc: "Website UI Design & Frontend Build", qty: 1, price: 1200 },
    { desc: "SEO Optimization & Speed Audit", qty: 1, price: 350 },
  ]);

  // Resume state
  const [resName, setResName] = useState("Aarav Sharma");
  const [resRole, setResRole] = useState("Senior Full-Stack Engineer");
  const [resContact, setResContact] = useState("aarav@example.com  |  +1 (555) 234-5678  |  San Francisco, CA");
  const [resSummary, setResSummary] = useState(
    "Results-driven software engineer with 6+ years of experience building fast, scalable web applications using TypeScript, React, Next.js, and Node.js."
  );
  const [resExp, setResExp] = useState(
    "Lead Engineer — CloudCraft (2023–Present)\n- Built client-side PDF & media pipelines serving 120k+ monthly active users.\n- Cut infrastructure spend by 68% by moving compute to the browser.\n\nSoftware Engineer — PixelForge (2020–2023)\n- Shipped responsive design systems and checkout flows increasing conversion by 22%."
  );
  const [resProjects, setResProjects] = useState(
    "Pagyx Offline Toolkit — Built 1,090+ zero-upload browser utilities with Next.js & pdf-lib."
  );
  const [resSkills, setResSkills] = useState(
    "TypeScript, React, Next.js, Tailwind CSS, Node.js, PostgreSQL, Docker, AWS"
  );
  const [resEdu, setResEdu] = useState("B.S. in Computer Science — State University (2016–2020)");

  // Receipt state
  const [recNum, setRecNum] = useState("RCPT-1042");
  const [recDate, setRecDate] = useState("2026-12-27");
  const [recFrom, setRecFrom] = useState("Jordan Lee");
  const [recTo, setRecTo] = useState("Acme Design Studio");
  const [recAmount, setRecAmount] = useState("$850.00");
  const [recMethod, setRecMethod] = useState("Bank Transfer / UPI");
  const [recFor, setRecFor] = useState("Monthly Retainer — December 2026");

  // Cover letter state
  const [clName, setClName] = useState("Aarav Sharma");
  const [clContact, setClContact] = useState("aarav@example.com | +1 (555) 234-5678");
  const [clCompany, setClCompany] = useState("Hiring Team, Northstar Labs");
  const [clRole, setClRole] = useState("Senior Frontend Engineer");
  const [clBody, setClBody] = useState(
    "I am excited to apply for the Senior Frontend Engineer role at Northstar Labs. Over the past 6 years, I have led high-performance web architecture and privacy-first browser products.\n\nAt CloudCraft, I designed zero-upload local workflows that reduced infrastructure cost by 68% while delighting over 120,000 monthly users. I would love to bring this same product obsession and engineering rigor to your team.\n\nThank you for your time and consideration. I look forward to speaking with you."
  );

  // NDA state
  const [ndaDisclosing, setNdaDisclosing] = useState("Acme Design Studio");
  const [ndaReceiving, setNdaReceiving] = useState("Jordan Lee Consulting");
  const [ndaDate, setNdaDate] = useState("2026-12-27");
  const [ndaYears, setNdaYears] = useState("2");
  const [ndaJurisdiction, setNdaJurisdiction] = useState("State of Delaware, USA");

  // Certificate state
  const [certRecipient, setCertRecipient] = useState("Maya Patel");
  const [certCourse, setCertCourse] = useState("Advanced Full-Stack Web Engineering");
  const [certIssuer, setCertIssuer] = useState("Pagyx Academy");
  const [certDate, setCertDate] = useState("December 27, 2026");

  // Rent receipt state
  const [rentTenant, setRentTenant] = useState("Rohan Verma");
  const [rentLandlord, setRentLandlord] = useState("Suresh Kapoor");
  const [rentAddress, setRentAddress] = useState("Apt 4B, Maple Residency, Indiranagar, Bengaluru");
  const [rentPeriod, setRentPeriod] = useState("December 2026");
  const [rentAmount, setRentAmount] = useState("$1,400.00");
  const [rentPan, setRentPan] = useState("ABCDE1234F");

  const subtotal = items.reduce((acc, i) => acc + i.qty * i.price, 0);
  const discountAmt = (subtotal * discountPct) / 100;
  const taxable = Math.max(0, subtotal - discountAmt);
  const taxAmt = (taxable * taxPct) / 100;
  const total = taxable + taxAmt;

  const handleLogoUpload = async (file: File | undefined) => {
    if (!file) return;
    const isPng = file.type === "image/png";
    const data = await file.arrayBuffer();
    setLogoBytes({ type: isPng ? "png" : "jpg", data, name: file.name });
  };

  const generateInvoiceOrQuote = async (isQuote: boolean) => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([595, 842]);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const reg = await doc.embedFont(StandardFonts.Helvetica);
    const accent = hexToRgb(accentHex);

    let y = 785;
    if (logoBytes) {
      try {
        const img =
          logoBytes.type === "png"
            ? await doc.embedPng(logoBytes.data)
            : await doc.embedJpg(logoBytes.data);
        const h = 38;
        const w = (img.width / img.height) * h;
        page.drawImage(img, { x: 48, y: y - 10, width: Math.min(w, 140), height: h });
        y -= 32;
      } catch {
        // ignore invalid image
      }
    }

    const title = isQuote ? "QUOTATION" : "INVOICE";
    page.drawText(title, { x: 48, y, size: 28, font: bold, color: rgb(0.06, 0.09, 0.16) });
    page.drawText(isQuote ? invNum.replace("INV", "QT") : invNum, { x: 410, y: y + 8, size: 12, font: bold, color: accent });
    page.drawText(`${isQuote ? "Valid Until" : "Due Date"}: ${dueDate}`, { x: 410, y: y - 8, size: 9.5, font: reg, color: rgb(0.35, 0.4, 0.48) });
    y -= 30;
    page.drawText(`From: ${bizName}`, { x: 48, y, size: 11, font: bold, color: rgb(0.15, 0.2, 0.28) });
    y -= 18;
    page.drawText(`${isQuote ? "Prepared For" : "Bill To"}: ${clientName}`, { x: 48, y, size: 11, font: reg, color: rgb(0.25, 0.3, 0.38) });
    y -= 34;

    page.drawRectangle({ x: 48, y: y - 6, width: 499, height: 24, color: rgb(0.95, 0.96, 0.98) });
    page.drawText("Description", { x: 56, y, size: 10, font: bold, color: rgb(0.1, 0.15, 0.24) });
    page.drawText("Qty", { x: 350, y, size: 10, font: bold, color: rgb(0.1, 0.15, 0.24) });
    page.drawText("Rate", { x: 410, y, size: 10, font: bold, color: rgb(0.1, 0.15, 0.24) });
    page.drawText("Amount", { x: 480, y, size: 10, font: bold, color: rgb(0.1, 0.15, 0.24) });
    y -= 28;

    for (const item of items) {
      page.drawText(item.desc.slice(0, 52), { x: 56, y, size: 10, font: reg, color: rgb(0.1, 0.12, 0.18) });
      page.drawText(String(item.qty), { x: 355, y, size: 10, font: reg, color: rgb(0.1, 0.12, 0.18) });
      page.drawText(`${currency}${item.price.toFixed(2)}`, { x: 410, y, size: 10, font: reg, color: rgb(0.1, 0.12, 0.18) });
      page.drawText(`${currency}${(item.qty * item.price).toFixed(2)}`, { x: 480, y, size: 10, font: bold, color: rgb(0.1, 0.12, 0.18) });
      y -= 22;
    }

    y -= 16;
    page.drawLine({ start: { x: 340, y }, end: { x: 547, y }, thickness: 1, color: rgb(0.85, 0.88, 0.92) });
    y -= 20;
    page.drawText("Subtotal:", { x: 355, y, size: 10, font: reg, color: rgb(0.3, 0.35, 0.42) });
    page.drawText(`${currency}${subtotal.toFixed(2)}`, { x: 480, y, size: 10, font: bold, color: rgb(0.1, 0.12, 0.18) });
    if (discountPct > 0) {
      y -= 18;
      page.drawText(`Discount (${discountPct}%):`, { x: 355, y, size: 10, font: reg, color: rgb(0.3, 0.35, 0.42) });
      page.drawText(`-${currency}${discountAmt.toFixed(2)}`, { x: 480, y, size: 10, font: bold, color: rgb(0.8, 0.15, 0.25) });
    }
    y -= 18;
    page.drawText(`Tax (${taxPct}%):`, { x: 355, y, size: 10, font: reg, color: rgb(0.3, 0.35, 0.42) });
    page.drawText(`${currency}${taxAmt.toFixed(2)}`, { x: 480, y, size: 10, font: bold, color: rgb(0.1, 0.12, 0.18) });
    y -= 24;
    page.drawText(isQuote ? "ESTIMATED TOTAL:" : "TOTAL DUE:", { x: 345, y, size: 11.5, font: bold, color: rgb(0.06, 0.09, 0.16) });
    page.drawText(`${currency}${total.toFixed(2)}`, { x: 472, y, size: 13, font: bold, color: accent });

    if (invNotes.trim()) {
      page.drawText("Notes & Payment Info:", { x: 48, y: 120, size: 9.5, font: bold, color: rgb(0.2, 0.25, 0.32) });
      let ny = 104;
      for (const l of wrapText(invNotes, 82)) {
        page.drawText(l, { x: 48, y: ny, size: 9.5, font: reg, color: rgb(0.35, 0.4, 0.48) });
        ny -= 13;
      }
    }

    const out = await doc.save();
    const fname = `${isQuote ? invNum.replace("INV", "QT") : invNum}.pdf`;
    downloadBytes(out, fname);
    setDoneMsg(`Downloaded ${fname} (generated 100% offline)!`);
  };

  const generateResume = async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([595, 842]);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const reg = await doc.embedFont(StandardFonts.Helvetica);
    const accent = hexToRgb(accentHex);

    let y = 788;
    page.drawText(resName, { x: 48, y, size: 22, font: bold, color: rgb(0.06, 0.09, 0.16) });
    y -= 20;
    page.drawText(resRole, { x: 48, y, size: 12, font: bold, color: accent });
    y -= 16;
    page.drawText(resContact, { x: 48, y, size: 9.5, font: reg, color: rgb(0.35, 0.4, 0.48) });
    y -= 14;
    page.drawLine({ start: { x: 48, y }, end: { x: 547, y }, thickness: 1.2, color: accent });
    y -= 24;

    const drawSection = (title: string, text: string) => {
      if (!text.trim()) return;
      page.drawText(title.toUpperCase(), { x: 48, y, size: 10.5, font: bold, color: accent });
      y -= 15;
      for (const line of wrapText(text, 86)) {
        if (!line) {
          y -= 6;
        } else {
          page.drawText(line, { x: 48, y, size: 10, font: reg, color: rgb(0.18, 0.22, 0.28) });
          y -= 14;
        }
      }
      y -= 12;
    };

    drawSection("Professional Summary", resSummary);
    drawSection("Experience", resExp);
    drawSection("Key Projects", resProjects);
    drawSection("Skills", resSkills);
    drawSection("Education", resEdu);

    const out = await doc.save();
    downloadBytes(out, `${resName.toLowerCase().replace(/\s+/g, "-")}-resume.pdf`);
    setDoneMsg("Downloaded ATS-friendly Resume PDF!");
  };

  const generateReceipt = async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([595, 450]);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const reg = await doc.embedFont(StandardFonts.Helvetica);
    const accent = hexToRgb(accentHex);

    page.drawRectangle({ x: 36, y: 36, width: 523, height: 378, borderColor: rgb(0.85, 0.88, 0.92), borderWidth: 1.5 });
    page.drawText("PAYMENT RECEIPT", { x: 60, y: 368, size: 22, font: bold, color: rgb(0.06, 0.09, 0.16) });
    page.drawText(`${recNum}  |  ${recDate}`, { x: 380, y: 372, size: 10, font: bold, color: accent });

    const rows = [
      ["Received From:", recFrom],
      ["Paid To:", recTo],
      ["Amount Paid:", recAmount],
      ["Payment Method:", recMethod],
      ["Description:", recFor],
    ];
    let y = 315;
    for (const [k, v] of rows) {
      page.drawText(k, { x: 60, y, size: 11, font: bold, color: rgb(0.35, 0.4, 0.48) });
      page.drawText(v, { x: 195, y, size: 11, font: reg, color: rgb(0.06, 0.09, 0.16) });
      y -= 32;
    }

    page.drawText("PAID IN FULL", { x: 60, y: 80, size: 13, font: bold, color: rgb(0.02, 0.59, 0.41) });
    page.drawLine({ start: { x: 360, y: 92 }, end: { x: 525, y: 92 }, thickness: 1, color: rgb(0.75, 0.8, 0.86) });
    page.drawText("Authorized Signature", { x: 392, y: 76, size: 9, font: reg, color: rgb(0.45, 0.5, 0.58) });

    downloadBytes(await doc.save(), `${recNum}.pdf`);
    setDoneMsg(`Downloaded ${recNum}.pdf!`);
  };

  const generateCoverLetter = async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([595, 842]);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const reg = await doc.embedFont(StandardFonts.Helvetica);
    const accent = hexToRgb(accentHex);

    let y = 780;
    page.drawText(clName, { x: 56, y, size: 20, font: bold, color: rgb(0.06, 0.09, 0.16) });
    y -= 18;
    page.drawText(clContact, { x: 56, y, size: 10, font: reg, color: rgb(0.35, 0.4, 0.48) });
    y -= 16;
    page.drawLine({ start: { x: 56, y }, end: { x: 539, y }, thickness: 1.2, color: accent });
    y -= 32;
    page.drawText(`To: ${clCompany}`, { x: 56, y, size: 11, font: bold, color: rgb(0.1, 0.14, 0.2) });
    y -= 18;
    page.drawText(`Re: Application for ${clRole}`, { x: 56, y, size: 11, font: bold, color: accent });
    y -= 32;

    for (const line of wrapText(clBody, 82)) {
      if (!line) {
        y -= 10;
      } else {
        page.drawText(line, { x: 56, y, size: 11, font: reg, color: rgb(0.15, 0.18, 0.25) });
        y -= 17;
      }
    }

    y -= 22;
    page.drawText("Sincerely,", { x: 56, y, size: 11, font: reg, color: rgb(0.2, 0.24, 0.3) });
    y -= 24;
    page.drawText(clName, { x: 56, y, size: 12, font: bold, color: rgb(0.06, 0.09, 0.16) });

    downloadBytes(await doc.save(), `cover-letter-${clRole.toLowerCase().replace(/\s+/g, "-")}.pdf`);
    setDoneMsg("Downloaded Cover Letter PDF!");
  };

  const generateNda = async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([595, 842]);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const reg = await doc.embedFont(StandardFonts.Helvetica);

    let y = 780;
    page.drawText("MUTUAL NON-DISCLOSURE AGREEMENT (NDA)", { x: 56, y, size: 16, font: bold, color: rgb(0.06, 0.09, 0.16) });
    y -= 24;
    const body = `This Mutual Non-Disclosure Agreement ("Agreement") is entered into as of ${ndaDate}, by and between ${ndaDisclosing} ("Disclosing Party") and ${ndaReceiving} ("Receiving Party").\n\n1. Confidential Information. Both parties agree to hold all non-public business, technical, financial, and product information shared during discussions in strict confidence.\n\n2. Obligations. The Receiving Party shall not disclose Confidential Information to any third party without prior written consent and shall use it solely to evaluate or perform the contemplated business relationship.\n\n3. Term. The confidentiality obligations under this Agreement shall remain in effect for ${ndaYears} year(s) from the Effective Date.\n\n4. Governing Law. This Agreement shall be governed by and construed in accordance with the laws of ${ndaJurisdiction}.`;

    for (const line of wrapText(body, 82)) {
      if (!line) {
        y -= 10;
      } else {
        page.drawText(line, { x: 56, y, size: 10.5, font: reg, color: rgb(0.15, 0.18, 0.25) });
        y -= 16;
      }
    }

    y -= 50;
    page.drawLine({ start: { x: 56, y }, end: { x: 250, y }, thickness: 1, color: rgb(0.6, 0.65, 0.72) });
    page.drawLine({ start: { x: 330, y }, end: { x: 525, y }, thickness: 1, color: rgb(0.6, 0.65, 0.72) });
    y -= 16;
    page.drawText(ndaDisclosing, { x: 56, y, size: 10, font: bold, color: rgb(0.1, 0.14, 0.2) });
    page.drawText(ndaReceiving, { x: 330, y, size: 10, font: bold, color: rgb(0.1, 0.14, 0.2) });

    downloadBytes(await doc.save(), `nda-${ndaDate}.pdf`);
    setDoneMsg("Downloaded Mutual NDA PDF!");
  };

  const generateCertificate = async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([842, 595]); // Landscape A4
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const reg = await doc.embedFont(StandardFonts.Helvetica);
    const accent = hexToRgb(accentHex);

    page.drawRectangle({ x: 32, y: 32, width: 778, height: 531, borderColor: accent, borderWidth: 4 });
    page.drawRectangle({ x: 44, y: 44, width: 754, height: 507, borderColor: rgb(0.82, 0.86, 0.92), borderWidth: 1.5 });

    const centerText = (text: string, yPos: number, size: number, font: typeof bold, color: ReturnType<typeof rgb>) => {
      const w = font.widthOfTextAtSize(text, size);
      page.drawText(text, { x: (842 - w) / 2, y: yPos, size, font, color });
    };

    centerText("CERTIFICATE OF COMPLETION", 465, 28, bold, rgb(0.06, 0.09, 0.16));
    centerText("THIS CERTIFIES THAT", 415, 11, bold, rgb(0.45, 0.5, 0.58));
    centerText(certRecipient, 355, 36, bold, accent);
    centerText("HAS SUCCESSFULLY COMPLETED", 308, 11, bold, rgb(0.45, 0.5, 0.58));
    centerText(certCourse, 260, 22, bold, rgb(0.1, 0.14, 0.22));
    centerText(`Awarded on ${certDate}  •  ${certIssuer}`, 185, 12, reg, rgb(0.3, 0.35, 0.42));

    page.drawLine({ start: { x: 310, y: 120 }, end: { x: 532, y: 120 }, thickness: 1, color: rgb(0.6, 0.65, 0.72) });
    centerText(certIssuer, 102, 10, bold, rgb(0.3, 0.35, 0.42));

    downloadBytes(await doc.save(), `certificate-${certRecipient.toLowerCase().replace(/\s+/g, "-")}.pdf`);
    setDoneMsg("Downloaded Landscape Certificate PDF!");
  };

  const generateRentReceipt = async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([595, 440]);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const reg = await doc.embedFont(StandardFonts.Helvetica);
    const accent = hexToRgb(accentHex);

    page.drawRectangle({ x: 36, y: 36, width: 523, height: 368, borderColor: rgb(0.85, 0.88, 0.92), borderWidth: 1.5 });
    page.drawText("HOUSE RENT RECEIPT", { x: 60, y: 362, size: 20, font: bold, color: rgb(0.06, 0.09, 0.16) });
    page.drawText(`Period: ${rentPeriod}`, { x: 390, y: 366, size: 10.5, font: bold, color: accent });

    const body = `Received a sum of ${rentAmount} from ${rentTenant} towards rent for the property located at ${rentAddress} for the period of ${rentPeriod}.`;
    let y = 305;
    for (const line of wrapText(body, 74)) {
      page.drawText(line, { x: 60, y, size: 11.5, font: reg, color: rgb(0.1, 0.14, 0.2) });
      y -= 20;
    }

    y -= 26;
    page.drawText(`Landlord Name: ${rentLandlord}`, { x: 60, y, size: 11, font: bold, color: rgb(0.1, 0.14, 0.2) });
    y -= 20;
    page.drawText(`Landlord Tax ID / PAN: ${rentPan}`, { x: 60, y, size: 10.5, font: reg, color: rgb(0.3, 0.35, 0.42) });

    page.drawLine({ start: { x: 360, y: 92 }, end: { x: 525, y: 92 }, thickness: 1, color: rgb(0.75, 0.8, 0.86) });
    page.drawText("Landlord Signature", { x: 398, y: 76, size: 9.5, font: reg, color: rgb(0.45, 0.5, 0.58) });

    downloadBytes(await doc.save(), `rent-receipt-${rentPeriod.toLowerCase().replace(/\s+/g, "-")}.pdf`);
    setDoneMsg("Downloaded House Rent Receipt PDF!");
  };

  const TABS: { id: TemplateTab; label: string }[] = [
    { id: "invoice", label: "Freelance Invoice" },
    { id: "quote", label: "Quotation / Estimate" },
    { id: "resume", label: "ATS Resume" },
    { id: "cover", label: "Cover Letter" },
    { id: "receipt", label: "Payment Receipt" },
    { id: "rent", label: "Rent Receipt" },
    { id: "nda", label: "Mutual NDA" },
    { id: "certificate", label: "Certificate" },
  ];

  return (
    <div className="space-y-6">
      {/* 8 Template Selector + Brand Accent Picker */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setDoneMsg(null);
              }}
              className={`rounded-xl border px-4 py-2 text-xs sm:text-sm font-bold transition ${
                tab === t.id
                  ? "border-indigo-600 bg-indigo-50 text-indigo-900 shadow-2xs"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
          Accent
          <input
            type="color"
            value={accentHex}
            onChange={(e) => setAccentHex(e.target.value)}
            className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent"
          />
        </label>
      </div>

      {doneMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {doneMsg}
        </div>
      )}

      {(tab === "invoice" || tab === "quote") && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:bg-indigo-50/50">
              <ImagePlus className="h-4 w-4 text-indigo-600" />
              {logoBytes ? `Logo: ${logoBytes.name}` : "Upload Company Logo (PNG/JPG)"}
              <input
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={(e) => handleLogoUpload(e.target.files?.[0])}
              />
            </label>
            {logoBytes && (
              <button
                type="button"
                onClick={() => setLogoBytes(null)}
                className="text-xs font-medium text-rose-600 hover:underline"
              >
                Remove logo
              </button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <input value={bizName} onChange={(e) => setBizName(e.target.value)} placeholder="Your Business" className="lg:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
            <input value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Client Name" className="lg:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
            <input value={invNum} onChange={(e) => setInvNum(e.target.value)} placeholder="Number" className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono" />
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="text-xs font-semibold text-slate-600">
              Currency Symbol
              <input value={currency} onChange={(e) => setCurrency(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Discount (%)
              <input type="number" min={0} max={100} value={discountPct} onChange={(e) => setDiscountPct(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Tax / GST (%)
              <input type="number" min={0} max={100} value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
            </label>
          </div>

          <div className="space-y-2.5">
            {items.map((item, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  value={item.desc}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx].desc = e.target.value;
                    setItems(next);
                  }}
                  placeholder="Item description"
                  className="col-span-6 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx].qty = Math.max(1, Number(e.target.value));
                    setItems(next);
                  }}
                  className="col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  value={item.price}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx].price = Number(e.target.value);
                    setItems(next);
                  }}
                  className="col-span-3 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setItems((p) => p.filter((_, i) => i !== idx))}
                  className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setItems((p) => [...p, { desc: "New Service Item", qty: 1, price: 100 }])}
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
            >
              <Plus className="h-3.5 w-3.5" /> Add Line Item
            </button>
          </div>

          <textarea
            rows={2}
            value={invNotes}
            onChange={(e) => setInvNotes(e.target.value)}
            placeholder="Payment instructions / bank details / terms..."
            className="w-full rounded-xl border border-slate-300 p-3 text-sm"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div className="text-sm font-bold text-slate-900">
              {tab === "quote" ? "Estimated Total:" : "Total Due:"}{" "}
              <span className="text-xl text-emerald-700">
                {currency}
                {total.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => generateInvoiceOrQuote(tab === "quote")}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-600 transition"
            >
              <Download className="h-4 w-4" />
              Download {tab === "quote" ? "Quotation" : "Invoice"} PDF
            </button>
          </div>
        </div>
      )}

      {tab === "resume" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={resName} onChange={(e) => setResName(e.target.value)} placeholder="Full Name" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold" />
            <input value={resRole} onChange={(e) => setResRole(e.target.value)} placeholder="Job Title" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          </div>
          <input value={resContact} onChange={(e) => setResContact(e.target.value)} placeholder="Email | Phone | Location" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          <textarea rows={2} value={resSummary} onChange={(e) => setResSummary(e.target.value)} placeholder="Summary" className="w-full rounded-xl border border-slate-300 p-3.5 text-sm" />
          <textarea rows={5} value={resExp} onChange={(e) => setResExp(e.target.value)} placeholder="Experience" className="w-full rounded-xl border border-slate-300 p-3.5 text-sm" />
          <textarea rows={2} value={resProjects} onChange={(e) => setResProjects(e.target.value)} placeholder="Key Projects / Certifications" className="w-full rounded-xl border border-slate-300 p-3.5 text-sm" />
          <input value={resSkills} onChange={(e) => setResSkills(e.target.value)} placeholder="Skills" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          <input value={resEdu} onChange={(e) => setResEdu(e.target.value)} placeholder="Education" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          <div className="flex justify-end pt-2">
            <button type="button" onClick={generateResume} className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-600 transition">
              <Download className="h-4 w-4" />
              Download ATS Resume PDF
            </button>
          </div>
        </div>
      )}

      {tab === "cover" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={clName} onChange={(e) => setClName(e.target.value)} placeholder="Your Name" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold" />
            <input value={clContact} onChange={(e) => setClContact(e.target.value)} placeholder="Contact Info" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={clCompany} onChange={(e) => setClCompany(e.target.value)} placeholder="Hiring Manager / Company" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={clRole} onChange={(e) => setClRole(e.target.value)} placeholder="Role Title" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          </div>
          <textarea rows={7} value={clBody} onChange={(e) => setClBody(e.target.value)} className="w-full rounded-xl border border-slate-300 p-3.5 text-sm" />
          <div className="flex justify-end">
            <button type="button" onClick={generateCoverLetter} className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-600 transition">
              <Download className="h-4 w-4" />
              Download Cover Letter PDF
            </button>
          </div>
        </div>
      )}

      {tab === "receipt" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={recNum} onChange={(e) => setRecNum(e.target.value)} placeholder="Receipt #" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-mono" />
            <input type="date" value={recDate} onChange={(e) => setRecDate(e.target.value)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={recFrom} onChange={(e) => setRecFrom(e.target.value)} placeholder="Received From" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={recTo} onChange={(e) => setRecTo(e.target.value)} placeholder="Paid To" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={recAmount} onChange={(e) => setRecAmount(e.target.value)} placeholder="Amount Paid" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold" />
            <input value={recMethod} onChange={(e) => setRecMethod(e.target.value)} placeholder="Payment Method" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          </div>
          <input value={recFor} onChange={(e) => setRecFor(e.target.value)} placeholder="Description" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          <div className="flex justify-end pt-2">
            <button type="button" onClick={generateReceipt} className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-600 transition">
              <Download className="h-4 w-4" />
              Download Receipt PDF
            </button>
          </div>
        </div>
      )}

      {tab === "rent" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={rentTenant} onChange={(e) => setRentTenant(e.target.value)} placeholder="Tenant Name" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={rentLandlord} onChange={(e) => setRentLandlord(e.target.value)} placeholder="Landlord Name" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={rentPeriod} onChange={(e) => setRentPeriod(e.target.value)} placeholder="Rent Month / Period" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={rentAmount} onChange={(e) => setRentAmount(e.target.value)} placeholder="Rent Amount" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold" />
            <input value={rentPan} onChange={(e) => setRentPan(e.target.value)} placeholder="Landlord Tax ID / PAN (optional)" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-mono" />
          </div>
          <input value={rentAddress} onChange={(e) => setRentAddress(e.target.value)} placeholder="Rented Property Address" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          <div className="flex justify-end pt-2">
            <button type="button" onClick={generateRentReceipt} className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-600 transition">
              <Download className="h-4 w-4" />
              Download Rent Receipt PDF
            </button>
          </div>
        </div>
      )}

      {tab === "nda" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={ndaDisclosing} onChange={(e) => setNdaDisclosing(e.target.value)} placeholder="Disclosing Party" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={ndaReceiving} onChange={(e) => setNdaReceiving(e.target.value)} placeholder="Receiving Party" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input type="date" value={ndaDate} onChange={(e) => setNdaDate(e.target.value)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input type="number" value={ndaYears} onChange={(e) => setNdaYears(e.target.value)} placeholder="Term (Years)" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          </div>
          <input value={ndaJurisdiction} onChange={(e) => setNdaJurisdiction(e.target.value)} placeholder="Governing Law / Jurisdiction" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          <div className="flex justify-end pt-2">
            <button type="button" onClick={generateNda} className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-600 transition">
              <Download className="h-4 w-4" />
              Download Mutual NDA PDF
            </button>
          </div>
        </div>
      )}

      {tab === "certificate" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={certRecipient} onChange={(e) => setCertRecipient(e.target.value)} placeholder="Recipient Full Name" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold" />
            <input value={certCourse} onChange={(e) => setCertCourse(e.target.value)} placeholder="Course / Achievement Title" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={certIssuer} onChange={(e) => setCertIssuer(e.target.value)} placeholder="Issuing Organization" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
            <input value={certDate} onChange={(e) => setCertDate(e.target.value)} placeholder="Award Date" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
          </div>
          <div className="flex justify-end pt-2">
            <button type="button" onClick={generateCertificate} className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-600 transition">
              <Download className="h-4 w-4" />
              Download Landscape Certificate PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
