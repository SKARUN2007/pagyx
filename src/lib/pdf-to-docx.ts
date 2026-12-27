import JSZip from "jszip";
import { getPdfJs } from "@/lib/pdf-utils";

export interface StyledRun {
  text: string;
  fontSizePt: number;
  isBold?: boolean;
  isItalic?: boolean;
}

export interface LayoutCell {
  runs: StyledRun[];
  x: number;
  width: number;
  align: "left" | "center" | "right";
}

export interface LayoutRow {
  cells: LayoutCell[];
  yPt: number; // distance from top of page in points
  spaceBeforePt: number;
  indentLeftPt: number;
  isHeading: boolean;
  isBullet: boolean;
  align: "left" | "center" | "right";
}

export interface StructuredPdfPage {
  widthPt: number;
  heightPt: number;
  marginLeftPt: number;
  marginRightPt: number;
  rows: LayoutRow[];
  plainText: string;
}

export type DocxExportMode = "editable" | "hybrid" | "layout";

export const OCR_LANGUAGES: { code: string; label: string; group: string }[] = [
  // Single Languages — Most Popular & Indian Languages
  { code: "eng", label: "English Only", group: "Indian & Popular (Single Language)" },
  { code: "tam", label: "Tamil Only (தமிழ்)", group: "Indian & Popular (Single Language)" },
  { code: "hin", label: "Hindi Only (हिन्दी)", group: "Indian & Popular (Single Language)" },
  { code: "tel", label: "Telugu Only (తెలుగు)", group: "Indian & Popular (Single Language)" },
  { code: "mal", label: "Malayalam Only (മലയാളം)", group: "Indian & Popular (Single Language)" },
  { code: "kan", label: "Kannada Only (ಕನ್ನಡ)", group: "Indian & Popular (Single Language)" },
  { code: "mar", label: "Marathi Only (मराठी)", group: "Indian & Popular (Single Language)" },
  { code: "ben", label: "Bengali Only (বাংলা)", group: "Indian & Popular (Single Language)" },
  { code: "guj", label: "Gujarati Only (ગુજરાતી)", group: "Indian & Popular (Single Language)" },
  { code: "pan", label: "Punjabi Only (ਪੰਜਾਬੀ)", group: "Indian & Popular (Single Language)" },
  { code: "ori", label: "Odia Only (ଓଡ଼ିଆ)", group: "Indian & Popular (Single Language)" },
  { code: "urd", label: "Urdu Only (اردو)", group: "Indian & Popular (Single Language)" },
  { code: "san", label: "Sanskrit Only (संस्कृतम्)", group: "Indian & Popular (Single Language)" },
  { code: "nep", label: "Nepali Only (नेपाली)", group: "Indian & Popular (Single Language)" },
  { code: "sin", label: "Sinhala Only (සිංහල)", group: "Indian & Popular (Single Language)" },

  // Global Single Languages
  { code: "spa", label: "Spanish Only (Español)", group: "Global Languages (Single Language)" },
  { code: "fra", label: "French Only (Français)", group: "Global Languages (Single Language)" },
  { code: "deu", label: "German Only (Deutsch)", group: "Global Languages (Single Language)" },
  { code: "ita", label: "Italian Only (Italiano)", group: "Global Languages (Single Language)" },
  { code: "por", label: "Portuguese Only (Português)", group: "Global Languages (Single Language)" },
  { code: "rus", label: "Russian Only (Русский)", group: "Global Languages (Single Language)" },
  { code: "ara", label: "Arabic Only (العربية)", group: "Global Languages (Single Language)" },
  { code: "fas", label: "Persian / Farsi Only (فارسی)", group: "Global Languages (Single Language)" },
  { code: "chi_sim", label: "Chinese Simplified (简体中文)", group: "Global Languages (Single Language)" },
  { code: "chi_tra", label: "Chinese Traditional (繁體中文)", group: "Global Languages (Single Language)" },
  { code: "jpn", label: "Japanese Only (日本語)", group: "Global Languages (Single Language)" },
  { code: "kor", label: "Korean Only (한국어)", group: "Global Languages (Single Language)" },
  { code: "tur", label: "Turkish Only (Türkçe)", group: "Global Languages (Single Language)" },
  { code: "vie", label: "Vietnamese Only (Tiếng Việt)", group: "Global Languages (Single Language)" },
  { code: "tha", label: "Thai Only (ไทย)", group: "Global Languages (Single Language)" },
  { code: "ind", label: "Indonesian Only (Bahasa)", group: "Global Languages (Single Language)" },
  { code: "msa", label: "Malay Only (Melayu)", group: "Global Languages (Single Language)" },
  { code: "nld", label: "Dutch Only (Nederlands)", group: "Global Languages (Single Language)" },
  { code: "pol", label: "Polish Only (Polski)", group: "Global Languages (Single Language)" },
  { code: "ukr", label: "Ukrainian Only (Українська)", group: "Global Languages (Single Language)" },
  { code: "ell", label: "Greek Only (Ελληνικά)", group: "Global Languages (Single Language)" },
  { code: "heb", label: "Hebrew Only (עברית)", group: "Global Languages (Single Language)" },
  { code: "swe", label: "Swedish Only (Svenska)", group: "Global Languages (Single Language)" },
  { code: "nor", label: "Norwegian Only (Norsk)", group: "Global Languages (Single Language)" },
  { code: "dan", label: "Danish Only (Dansk)", group: "Global Languages (Single Language)" },
  { code: "fin", label: "Finnish Only (Suomi)", group: "Global Languages (Single Language)" },
  { code: "ces", label: "Czech Only (Čeština)", group: "Global Languages (Single Language)" },
  { code: "ron", label: "Romanian Only (Română)", group: "Global Languages (Single Language)" },
  { code: "hun", label: "Hungarian Only (Magyar)", group: "Global Languages (Single Language)" },
  { code: "mya", label: "Burmese Only (မြန်မာ)", group: "Global Languages (Single Language)" },
  { code: "khm", label: "Khmer Only (ខ្មែរ)", group: "Global Languages (Single Language)" },

  // Bilingual (+ English) for Mixed Documents
  { code: "tam+eng", label: "Tamil + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "hin+eng", label: "Hindi + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "tel+eng", label: "Telugu + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "mal+eng", label: "Malayalam + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "kan+eng", label: "Kannada + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "mar+eng", label: "Marathi + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "ben+eng", label: "Bengali + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "ara+eng", label: "Arabic + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "chi_sim+eng", label: "Chinese + English (Mixed)", group: "Bilingual (+ English)" },
  { code: "jpn+eng", label: "Japanese + English (Mixed)", group: "Bilingual (+ English)" },
];

export const OCR_LANGUAGE_GROUPS = Array.from(
  new Set(OCR_LANGUAGES.map((l) => l.group))
);

/**
 * Enhances scanned PDF/photo contrast in-place on a canvas before OCR
 * so faint/photocopied text (especially Indic diacritics) reads cleanly.
 */
export function preprocessCanvasForOcr(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = img.data;
  // Convert to high-contrast grayscale (gentle S-curve to preserve thin strokes)
  for (let i = 0; i < data.length; i += 4) {
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    // Boost contrast around mid-gray (175) while keeping background crisp white
    let v = (gray - 165) * 1.65 + 165;
    if (v > 235) v = 255;
    if (v < 20) v = 0;
    const clamped = Math.max(0, Math.min(255, Math.round(v)));
    data[i] = clamped;
    data[i + 1] = clamped;
    data[i + 2] = clamped;
  }
  ctx.putImageData(img, 0, 0);
}

/**
 * Strips illegal XML 1.0 control characters (which cause Microsoft Word
 * "corrupt content" warnings) and escapes XML entities.
 */
function escapeXml(text: string): string {
  return text
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isBulletLine(text: string): boolean {
  return /^([•●▪◦‣–—*-]\s+|\d+[.)]\s+)/.test(text.trim());
}

function isLikelyTitle(text: string): boolean {
  const t = text.trim();
  if (t.length < 3 || t.length > 90) return false;
  const letters = t.replace(/[^A-Za-z]/g, "");
  return letters.length >= 4 && letters === letters.toUpperCase();
}

function ptToTwips(pt: number): number {
  return Math.max(0, Math.round(pt * 20));
}

function clampFontHalfPt(pt: number): number {
  const clamped = Math.max(7.5, Math.min(34, pt));
  return Math.round(clamped * 2);
}

const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Nirmala UI"/>
        <w:sz w:val="22"/>
        <w:szCs w:val="22"/>
        <w:color w:val="1E293B"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="80" w:line="264" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr>
      <w:spacing w:before="200" w:after="100"/>
    </w:pPr>
    <w:rPr>
      <w:b/>
      <w:color w:val="0F172A"/>
    </w:rPr>
  </w:style>
</w:styles>`;

function buildSectPrXml(widthPt: number, heightPt: number, marginPt = 54): string {
  const w = ptToTwips(widthPt || 612);
  const h = ptToTwips(heightPt || 792);
  const m = ptToTwips(marginPt);
  const orient = w > h ? ' w:orient="landscape"' : "";
  return `<w:sectPr>
  <w:pgSz w:w="${w}" w:h="${h}"${orient}/>
  <w:pgMar w:top="${m}" w:right="${m}" w:bottom="${m}" w:left="${m}" w:header="720" w:footer="720" w:gutter="0"/>
</w:sectPr>`;
}

function runsToXml(runs: StyledRun[], forceBold = false): string {
  return runs
    .map((run) => {
      const safe = escapeXml(run.text);
      const sz = clampFontHalfPt(run.fontSizePt);
      const rPrParts: string[] = [`<w:sz w:val="${sz}"/>`, `<w:szCs w:val="${sz}"/>`];
      if (forceBold || run.isBold) rPrParts.push(`<w:b/>`);
      if (run.isItalic) rPrParts.push(`<w:i/>`);
      return `<w:r><w:rPr>${rPrParts.join("")}</w:rPr><w:t xml:space="preserve">${safe}</w:t></w:r>`;
    })
    .join("");
}

function rowToParagraphXml(row: LayoutRow): string {
  const pPrParts: string[] = [];
  if (row.isHeading) pPrParts.push(`<w:pStyle w:val="Heading1"/>`);
  if (row.align === "center") pPrParts.push(`<w:jc w:val="center"/>`);
  else if (row.align === "right") pPrParts.push(`<w:jc w:val="right"/>`);

  if (row.isBullet) {
    const leftTwips = Math.max(360, ptToTwips(row.indentLeftPt) + 240);
    pPrParts.push(`<w:ind w:left="${leftTwips}" w:hanging="200"/>`);
  } else if (row.align === "left" && row.indentLeftPt > 14) {
    const clampedIndent = Math.min(3600, ptToTwips(row.indentLeftPt));
    pPrParts.push(`<w:ind w:left="${clampedIndent}"/>`);
  }

  const beforeTwips = Math.min(720, ptToTwips(row.spaceBeforePt));
  if (beforeTwips > 40 && !row.isHeading) {
    pPrParts.push(`<w:spacing w:before="${beforeTwips}" w:after="80"/>`);
  }

  const pPr = pPrParts.length > 0 ? `<w:pPr>${pPrParts.join("")}</w:pPr>` : "";
  const allRuns = row.cells.flatMap((c, idx) =>
    idx > 0
      ? [{ text: "   ", fontSizePt: c.runs[0]?.fontSizePt || 11 }, ...c.runs]
      : c.runs
  );
  return `<w:p>${pPr}${runsToXml(allRuns, row.isHeading)}</w:p>`;
}

function rowsGroupToTableXml(tableRows: LayoutRow[], contentWidthPt: number): string {
  const colCount = Math.max(...tableRows.map((r) => r.cells.length));
  const totalTwips = Math.max(4000, ptToTwips(contentWidthPt));

  // Estimate column widths proportionally from cell x-positions
  const colWeights = new Array<number>(colCount).fill(1);
  for (const r of tableRows) {
    if (r.cells.length === colCount) {
      for (let c = 0; c < colCount; c++) {
        const nextX =
          c < colCount - 1
            ? r.cells[c + 1].x
            : r.cells[c].x + Math.max(60, r.cells[c].width);
        const span = Math.max(40, nextX - r.cells[c].x);
        colWeights[c] = Math.max(colWeights[c], span);
      }
    }
  }
  const weightSum = colWeights.reduce((a, b) => a + b, 0) || colCount;
  const colTwips = colWeights.map((w) =>
    Math.max(720, Math.round((w / weightSum) * totalTwips))
  );

  const gridXml = colTwips.map((tw) => `<w:gridCol w:w="${tw}"/>`).join("");

  const trXml = tableRows
    .map((r) => {
      const cellsXml: string[] = [];
      for (let c = 0; c < colCount; c++) {
        const cell = r.cells[c];
        const jc =
          cell?.align === "right"
            ? `<w:jc w:val="right"/>`
            : cell?.align === "center"
            ? `<w:jc w:val="center"/>`
            : "";
        const runsXml = cell ? runsToXml(cell.runs, r.isHeading) : `<w:r><w:t></w:t></w:r>`;
        cellsXml.push(`<w:tc>
          <w:tcPr>
            <w:tcW w:w="${colTwips[c]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="50" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          <w:p><w:pPr>${jc}<w:spacing w:before="0" w:after="40"/></w:pPr>${runsXml}</w:p>
        </w:tc>`);
      }
      return `<w:tr>${cellsXml.join("")}</w:tr>`;
    })
    .join("\n");

  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="${totalTwips}" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
        <w:bottom w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="F1F5F9"/>
        <w:left w:val="none"/><w:right w:val="none"/><w:insideV w:val="none"/>
      </w:tblBorders>
    </w:tblPr>
    <w:tblGrid>${gridXml}</w:tblGrid>
    ${trXml}
  </w:tbl>`;
}

function structuredPageToBodyXml(page: StructuredPdfPage): string[] {
  const out: string[] = [];
  const contentWidthPt = Math.max(
    300,
    page.widthPt - page.marginLeftPt - page.marginRightPt
  );

  let i = 0;
  while (i < page.rows.length) {
    const row = page.rows[i];
    if (row.cells.length >= 2) {
      // Group consecutive multi-column rows (same or compatible column count <= 5) into a real Word table
      const group: LayoutRow[] = [row];
      let j = i + 1;
      while (
        j < page.rows.length &&
        page.rows[j].cells.length >= 2 &&
        page.rows[j].cells.length <= 5 &&
        page.rows[j].spaceBeforePt < 28
      ) {
        group.push(page.rows[j]);
        j++;
      }
      out.push(rowsGroupToTableXml(group, contentWidthPt));
      i = j;
    } else {
      out.push(rowToParagraphXml(row));
      i++;
    }
  }
  return out;
}

function imageDrawingParagraphXml(
  id: number,
  rId: string,
  imgName: string,
  cx: number,
  cy: number
): string {
  return `<w:p>
    <w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="140"/></w:pPr>
    <w:r>
      <w:drawing>
        <wp:inline distT="0" distB="0" distL="0" distR="0"
          xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
          <wp:extent cx="${cx}" cy="${cy}"/>
          <wp:docPr id="${id}" name="Page ${id}"/>
          <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
            <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:nvPicPr>
                  <pic:cNvPr id="${id}" name="${imgName}"/>
                  <pic:cNvPicPr/>
                </pic:nvPicPr>
                <pic:blipFill>
                  <a:blip r:embed="${rId}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/>
                  <a:stretch><a:fillRect/></a:stretch>
                </pic:blipFill>
                <pic:spPr>
                  <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
                  <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                </pic:spPr>
              </pic:pic>
            </a:graphicData>
          </a:graphic>
        </wp:inline>
      </w:drawing>
    </w:r>
  </w:p>`;
}

/**
 * Extracts layout-structured pages (exact dimensions, multi-column tables,
 * bold/italic, font sizes, alignment & indentation) from a digital PDF.
 */
export async function extractStructuredPagesFromPdf(
  fileBytes: Uint8Array
): Promise<{ pages: StructuredPdfPage[]; totalChars: number }> {
  const pdfjs = await getPdfJs();
  const pdf = await pdfjs.getDocument({ data: fileBytes.slice() }).promise;
  const pages: StructuredPdfPage[] = [];
  let totalChars = 0;

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1 });
    const pageWidth = viewport.width || 612;
    const pageHeight = viewport.height || 792;
    const content = await page.getTextContent();

    type RawSpan = {
      str: string;
      x: number;
      yTop: number;
      width: number;
      fontSize: number;
      isBold: boolean;
      isItalic: boolean;
    };

    const spans: RawSpan[] = [];
    for (const item of content.items) {
      if ("str" in item && item.str.length > 0) {
        const fontSize = Math.hypot(item.transform[0], item.transform[1]) || 11;
        const fontName = "fontName" in item ? String(item.fontName) : "";
        const styleFont =
          content.styles && fontName in content.styles
            ? String(content.styles[fontName]?.fontFamily || "")
            : "";
        const combinedFont = `${fontName} ${styleFont}`;
        spans.push({
          str: item.str,
          x: item.transform[4],
          yTop: pageHeight - item.transform[5],
          width: item.width || 0,
          fontSize,
          isBold: /bold|black|heavy|semibold/i.test(combinedFont),
          isItalic: /italic|oblique/i.test(combinedFont),
        });
      }
    }

    const avgFont =
      spans.length > 0
        ? spans.reduce((sum, s) => sum + s.fontSize, 0) / spans.length
        : 11;

    const minPageX =
      spans.length > 0 ? Math.min(...spans.map((s) => s.x)) : 54;
    const marginLeftPt = Math.max(36, Math.min(90, minPageX));

    // Group spans into visual rows by yTop
    const rowGroups: { yTop: number; spans: RawSpan[] }[] = [];
    for (const span of spans) {
      const existing = rowGroups.find(
        (g) => Math.abs(g.yTop - span.yTop) <= Math.max(3.5, span.fontSize * 0.4)
      );
      if (existing) existing.spans.push(span);
      else rowGroups.push({ yTop: span.yTop, spans: [span] });
    }
    rowGroups.sort((a, b) => a.yTop - b.yTop);

    const gaps: number[] = [];
    for (let k = 1; k < rowGroups.length; k++) {
      const diff = rowGroups[k].yTop - rowGroups[k - 1].yTop;
      if (diff > 2 && diff < avgFont * 4) gaps.push(diff);
    }
    const avgLineGap =
      gaps.length > 0
        ? gaps.reduce((a, c) => a + c, 0) / gaps.length
        : avgFont * 1.35;

    const rows: LayoutRow[] = [];
    let prevYTop: number | null = null;

    for (const group of rowGroups) {
      group.spans.sort((a, b) => a.x - b.x);

      // Split spans on the same row into columns whenever there is a large horizontal gap
      const cellSpanGroups: RawSpan[][] = [];
      let currentCell: RawSpan[] = [];
      let lastRight: number | null = null;

      for (const s of group.spans) {
        if (lastRight !== null) {
          const gap = s.x - lastRight;
          if (gap > Math.max(s.fontSize * 2.5, 26) && currentCell.length > 0) {
            cellSpanGroups.push(currentCell);
            currentCell = [];
          }
        }
        currentCell.push(s);
        lastRight = Math.max(lastRight ?? 0, s.x + s.width);
      }
      if (currentCell.length > 0) cellSpanGroups.push(currentCell);

      const cells: LayoutCell[] = [];
      for (const cSpans of cellSpanGroups) {
        const runs: StyledRun[] = [];
        let cLastRight: number | null = null;
        for (const s of cSpans) {
          let prefix = "";
          if (cLastRight !== null) {
            const gap = s.x - cLastRight;
            const prevText = runs[runs.length - 1]?.text || "";
            if (
              gap > s.fontSize * 0.16 &&
              !prevText.endsWith(" ") &&
              !s.str.startsWith(" ")
            ) {
              prefix = " ";
            }
          }
          const lastRun = runs[runs.length - 1];
          if (
            lastRun &&
            Math.abs(lastRun.fontSizePt - s.fontSize) < 0.8 &&
            lastRun.isBold === s.isBold &&
            lastRun.isItalic === s.isItalic
          ) {
            lastRun.text += prefix + s.str;
          } else {
            runs.push({
              text: prefix + s.str,
              fontSizePt: s.fontSize,
              isBold: s.isBold,
              isItalic: s.isItalic,
            });
          }
          cLastRight = s.x + s.width;
        }

        const cellText = runs.map((r) => r.text).join("").trim();
        if (!cellText) continue;

        const cMinX = cSpans[0].x;
        const cMaxX = cLastRight ?? cMinX;
        const cWidth = Math.max(0, cMaxX - cMinX);
        const cCenter = (cMinX + cMaxX) / 2;

        let align: "left" | "center" | "right" = "left";
        if (
          cellSpanGroups.length === 1 &&
          cWidth < pageWidth * 0.72 &&
          Math.abs(cCenter - pageWidth / 2) < pageWidth * 0.08 &&
          cMinX > pageWidth * 0.14
        ) {
          align = "center";
        } else if (cMinX > pageWidth * 0.62 && cWidth < pageWidth * 0.35) {
          align = "right";
        }

        cells.push({ runs, x: cMinX, width: cWidth, align });
      }

      if (cells.length === 0) continue;

      const rowText = cells
        .map((c) => c.runs.map((r) => r.text).join("").trim())
        .join("   ");
      totalChars += rowText.length;

      const maxFont = Math.max(
        ...cells.flatMap((c) => c.runs.map((r) => r.fontSizePt))
      );
      const yGap = prevYTop !== null ? group.yTop - prevYTop : 0;
      const spaceBeforePt =
        prevYTop !== null && yGap > avgLineGap * 1.45
          ? Math.min(28, yGap - avgLineGap * 0.6)
          : 0;
      const firstX = cells[0].x;
      const align = cells.length === 1 ? cells[0].align : "left";

      rows.push({
        cells,
        yPt: group.yTop,
        spaceBeforePt,
        indentLeftPt: Math.max(0, firstX - marginLeftPt),
        isHeading:
          cells.length === 1 &&
          ((maxFont >= avgFont * 1.25 && rowText.length <= 120) ||
            (align === "center" && isLikelyTitle(rowText))),
        isBullet: cells.length === 1 && isBulletLine(rowText),
        align,
      });
      prevYTop = group.yTop;
    }

    const plainText = rows
      .map((r, idx) => {
        const t = r.cells
          .map((c) => c.runs.map((run) => run.text).join("").trim())
          .join("\t");
        return r.spaceBeforePt > 6 && idx > 0 ? `\n${t}` : t;
      })
      .join("\n");

    pages.push({
      widthPt: pageWidth,
      heightPt: pageHeight,
      marginLeftPt,
      marginRightPt: marginLeftPt,
      rows,
      plainText,
    });
  }

  await pdf.cleanup();
  return { pages, totalChars };
}

/**
 * Runs local browser OCR (tesseract.js v7) with word/line bounding boxes
 * so even scanned PDFs reconstruct multi-column tables, alignment, and font sizes!
 */
export async function runStructuredOcrOnPdf(
  fileBytes: Uint8Array,
  onProgress: (msg: string) => void,
  lang = "eng"
): Promise<StructuredPdfPage[]> {
  const [{ createWorker }, pdfjs] = await Promise.all([
    import("tesseract.js"),
    getPdfJs(),
  ]);

  const pdf = await pdfjs.getDocument({ data: fileBytes.slice() }).promise;
  let currentPage = 1;
  const totalPages = pdf.numPages;

  const worker = await createWorker(lang, 1, {
    logger: (m) => {
      if (m.status === "loading language traineddata") {
        onProgress(`Downloading ${lang.toUpperCase()} OCR language pack (cached locally)...`);
      } else if (m.status === "recognizing text" && typeof m.progress === "number") {
        onProgress(
          `Reading scanned page ${currentPage} of ${totalPages} (${lang.toUpperCase()}, ${Math.round(
            m.progress * 100
          )}%)...`
        );
      }
    },
  });

  const pages: StructuredPdfPage[] = [];
  const renderScale = 2.5;

  for (let i = 1; i <= totalPages; i++) {
    currentPage = i;
    onProgress(`Scanning page ${i} of ${totalPages} locally...`);
    const page = await pdf.getPage(i);
    const baseVp = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: renderScale });

    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) continue;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    preprocessCanvasForOcr(canvas);

    const { data } = await worker.recognize(canvas, {}, { blocks: true });

    const pageWidthPt = baseVp.width || 612;
    const pageHeightPt = baseVp.height || 792;
    const scaleToPt = pageWidthPt / canvas.width;

    // Collect all OCR lines with bounding boxes
    type OcrLine = {
      text: string;
      x0: number;
      y0: number;
      x1: number;
      y1: number;
      words: { text: string; x0: number; x1: number; y0: number; y1: number }[];
    };

    const ocrLines: OcrLine[] = [];
    if (data.blocks) {
      for (const block of data.blocks) {
        for (const para of block.paragraphs || []) {
          for (const line of para.lines || []) {
            const clean = line.text.trim();
            if (!clean) continue;
            ocrLines.push({
              text: clean,
              x0: line.bbox.x0 * scaleToPt,
              y0: line.bbox.y0 * scaleToPt,
              x1: line.bbox.x1 * scaleToPt,
              y1: line.bbox.y1 * scaleToPt,
              words: (line.words || [])
                .filter((w) => w.text.trim().length > 0)
                .map((w) => ({
                  text: w.text.trim(),
                  x0: w.bbox.x0 * scaleToPt,
                  x1: w.bbox.x1 * scaleToPt,
                  y0: w.bbox.y0 * scaleToPt,
                  y1: w.bbox.y1 * scaleToPt,
                })),
            });
          }
        }
      }
    }

    ocrLines.sort((a, b) => a.y0 - b.y0);

    const heights = ocrLines
      .map((l) => Math.max(8, l.y1 - l.y0))
      .filter((h) => h < 48);
    const avgHeightPt =
      heights.length > 0
        ? heights.reduce((a, b) => a + b, 0) / heights.length
        : 12;

    const minXPt =
      ocrLines.length > 0 ? Math.min(...ocrLines.map((l) => l.x0)) : 54;
    const marginLeftPt = Math.max(36, Math.min(90, minXPt));

    const rows: LayoutRow[] = [];
    let prevY0: number | null = null;

    for (const line of ocrLines) {
      const lineHeightPt = Math.max(8, line.y1 - line.y0);
      const estFontPt = Math.max(9, Math.min(26, lineHeightPt * 0.78));

      // Split words into columns if wide horizontal gap exists inside the scanned line
      const cells: LayoutCell[] = [];
      if (line.words.length > 0) {
        let curWords = [line.words[0]];
        for (let wIdx = 1; wIdx < line.words.length; wIdx++) {
          const prevW = line.words[wIdx - 1];
          const curW = line.words[wIdx];
          const gap = curW.x0 - prevW.x1;
          if (gap > Math.max(estFontPt * 2.8, 30)) {
            const cText = curWords.map((w) => w.text).join(" ");
            cells.push({
              runs: [{ text: cText, fontSizePt: estFontPt }],
              x: curWords[0].x0,
              width: curWords[curWords.length - 1].x1 - curWords[0].x0,
              align: "left",
            });
            curWords = [curW];
          } else {
            curWords.push(curW);
          }
        }
        const lastText = curWords.map((w) => w.text).join(" ");
        const cX = curWords[0].x0;
        const cW = curWords[curWords.length - 1].x1 - cX;
        cells.push({
          runs: [{ text: lastText, fontSizePt: estFontPt }],
          x: cX,
          width: cW,
          align: cells.length > 0 && cX > pageWidthPt * 0.62 ? "right" : "left",
        });
      } else {
        cells.push({
          runs: [{ text: line.text, fontSizePt: estFontPt }],
          x: line.x0,
          width: line.x1 - line.x0,
          align: "left",
        });
      }

      const lineWidth = line.x1 - line.x0;
      const lineCenter = (line.x0 + line.x1) / 2;
      let align: "left" | "center" | "right" = "left";
      if (
        cells.length === 1 &&
        lineWidth < pageWidthPt * 0.7 &&
        Math.abs(lineCenter - pageWidthPt / 2) < pageWidthPt * 0.08 &&
        line.x0 > pageWidthPt * 0.15
      ) {
        align = "center";
        cells[0].align = "center";
      } else if (
        cells.length === 1 &&
        line.x0 > pageWidthPt * 0.6 &&
        lineWidth < pageWidthPt * 0.36
      ) {
        align = "right";
        cells[0].align = "right";
      }

      const yGap = prevY0 !== null ? line.y0 - prevY0 : 0;
      const spaceBeforePt =
        prevY0 !== null && yGap > avgHeightPt * 1.8
          ? Math.min(28, yGap - avgHeightPt)
          : 0;

      rows.push({
        cells,
        yPt: line.y0,
        spaceBeforePt,
        indentLeftPt: Math.max(0, line.x0 - marginLeftPt),
        isHeading:
          cells.length === 1 &&
          (lineHeightPt >= avgHeightPt * 1.32 || isLikelyTitle(line.text)),
        isBullet: cells.length === 1 && isBulletLine(line.text),
        align,
      });
      prevY0 = line.y0;
    }

    const plainText = rows
      .map((r, idx) => {
        const t = r.cells
          .map((c) => c.runs.map((run) => run.text).join("").trim())
          .join("\t");
        return r.spaceBeforePt > 6 && idx > 0 ? `\n${t}` : t;
      })
      .join("\n");

    pages.push({
      widthPt: pageWidthPt,
      heightPt: pageHeightPt,
      marginLeftPt,
      marginRightPt: marginLeftPt,
      rows,
      plainText,
    });
  }

  await worker.terminate();
  await pdf.cleanup();
  return pages;
}

/**
 * Applies any manual user edits made in the textarea while preserving
 * structured tables & formatting for unchanged pages.
 */
function mergeEditedTextWithStructure(
  editedText: string,
  structuredPages: StructuredPdfPage[]
): StructuredPdfPage[] {
  const originalJoined = structuredPages
    .map((p, idx) => `--- Page ${idx + 1} ---\n${p.plainText}`)
    .join("\n\n")
    .trim();

  if (editedText.trim() === originalJoined) {
    return structuredPages;
  }

  const pageChunks = editedText
    .split(/^--- Page \d+ ---\s*$/gm)
    .map((c) => c.trim())
    .filter((c, idx, arr) => c.length > 0 || arr.length === 1);

  return pageChunks.map((chunk, idx) => {
    const base = structuredPages[idx] || {
      widthPt: 612,
      heightPt: 792,
      marginLeftPt: 54,
      marginRightPt: 54,
      rows: [],
      plainText: "",
    };
    if (chunk === base.plainText.trim()) return base;

    const rawLines = chunk.split(/\r?\n/);
    const rows: LayoutRow[] = [];
    let pendingGap = false;

    for (const raw of rawLines) {
      const trimmed = raw.trim();
      if (!trimmed) {
        pendingGap = true;
        continue;
      }
      const cols = trimmed.split("\t").map((c) => c.trim()).filter(Boolean);
      const cells: LayoutCell[] = cols.map((colText, cIdx) => ({
        runs: [{ text: colText, fontSizePt: 11 }],
        x: base.marginLeftPt + cIdx * 180,
        width: 170,
        align: "left",
      }));
      rows.push({
        cells,
        yPt: 0,
        spaceBeforePt: pendingGap ? 10 : 0,
        indentLeftPt: 0,
        isHeading: cols.length === 1 && isLikelyTitle(trimmed),
        isBullet: cols.length === 1 && isBulletLine(trimmed),
        align: "left",
      });
      pendingGap = false;
    }

    return { ...base, rows, plainText: chunk };
  });
}

export async function generateDocxFromPdf({
  fileBytes,
  mode,
  structuredPages,
  editedText,
}: {
  fileBytes: Uint8Array;
  mode: DocxExportMode;
  structuredPages: StructuredPdfPage[];
  editedText: string;
}): Promise<Blob> {
  const finalPages = mergeEditedTextWithStructure(editedText, structuredPages);
  const firstPage = finalPages[0] || {
    widthPt: 612,
    heightPt: 792,
    marginLeftPt: 54,
  };
  const sectPr = buildSectPrXml(
    firstPage.widthPt,
    firstPage.heightPt,
    firstPage.marginLeftPt
  );

  const zip = new JSZip();
  const relsEntries: string[] = [
    `<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`,
  ];
  const bodyEntries: string[] = [];
  let hasImages = false;

  if (mode === "editable") {
    finalPages.forEach((page, idx) => {
      bodyEntries.push(...structuredPageToBodyXml(page));
      if (idx < finalPages.length - 1) {
        bodyEntries.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
      }
    });
  } else {
    hasImages = true;
    const pdfjs = await getPdfJs();
    const pdf = await pdfjs.getDocument({ data: fileBytes.slice() }).promise;
    const includeText = mode === "hybrid";

    const maxWidthEmu = includeText ? 5486400 : 5943600;
    const maxHeightEmu = includeText ? 5486400 : 8229600;

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.65 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport, canvas }).promise;

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Canvas export failed"))),
          "image/jpeg",
          0.86
        );
      });
      const imgBytes = new Uint8Array(await blob.arrayBuffer());
      const imgName = `page${i}.jpg`;
      const rId = `rIdImg${i}`;

      zip.file(`word/media/${imgName}`, imgBytes);
      relsEntries.push(
        `<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${imgName}"/>`
      );

      const aspect = canvas.height / canvas.width;
      let cx = maxWidthEmu;
      let cy = Math.round(cx * aspect);
      if (cy > maxHeightEmu) {
        cy = maxHeightEmu;
        cx = Math.round(cy / aspect);
      }

      bodyEntries.push(imageDrawingParagraphXml(i, rId, imgName, cx, cy));

      if (includeText && finalPages[i - 1] && finalPages[i - 1].rows.length > 0) {
        bodyEntries.push(
          `<w:p><w:pPr><w:spacing w:before="120" w:after="80"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="4F46E5"/><w:sz w:val="20"/></w:rPr><w:t>Editable Content — Page ${i}</w:t></w:r></w:p>`
        );
        bodyEntries.push(...structuredPageToBodyXml(finalPages[i - 1]));
      }

      if (i < pdf.numPages) {
        bodyEntries.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
      }
    }

    await pdf.cleanup();
  }

  if (bodyEntries.length === 0) {
    bodyEntries.push(`<w:p><w:r><w:t></w:t></w:r></w:p>`);
  }

  zip.file(
    "[Content_Types].xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>${
    hasImages ? '\n  <Default Extension="jpg" ContentType="image/jpeg"/>' : ""
  }
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`
  );

  zip.file(
    "_rels/.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  zip.file(
    "word/_rels/document.xml.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${relsEntries.join("\n  ")}
</Relationships>`
  );

  zip.file("word/styles.xml", STYLES_XML);

  zip.file(
    "word/document.xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${bodyEntries.join("\n    ")}
    ${sectPr}
  </w:body>
</w:document>`
  );

  return zip.generateAsync({
    type: "blob",
    mimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
}
