"use client";

import dynamic from "next/dynamic";

function ToolLoadingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse py-4">
      <div className="h-44 w-full rounded-2xl bg-slate-100 border border-slate-200/70" />
      <div className="flex justify-end gap-3">
        <div className="h-10 w-36 rounded-xl bg-slate-100" />
      </div>
    </div>
  );
}

const MergePdfTool = dynamic(() => import("@/components/tools/MergePdfTool").then((m) => m.MergePdfTool), { loading: ToolLoadingSkeleton });
const SplitPdfTool = dynamic(() => import("@/components/tools/SplitPdfTool").then((m) => m.SplitPdfTool), { loading: ToolLoadingSkeleton });
const OrganizePdfTool = dynamic(() => import("@/components/tools/OrganizePdfTool").then((m) => m.OrganizePdfTool), { loading: ToolLoadingSkeleton });
const CompressPdfTool = dynamic(() => import("@/components/tools/CompressPdfTool").then((m) => m.CompressPdfTool), { loading: ToolLoadingSkeleton });
const RotatePdfTool = dynamic(() => import("@/components/tools/RotatePdfTool").then((m) => m.RotatePdfTool), { loading: ToolLoadingSkeleton });
const CropPdfTool = dynamic(() => import("@/components/tools/CropPdfTool").then((m) => m.CropPdfTool), { loading: ToolLoadingSkeleton });
const PdfToTextTool = dynamic(() => import("@/components/tools/PdfToTextTool").then((m) => m.PdfToTextTool), { loading: ToolLoadingSkeleton });
const PdfToImageTool = dynamic(() => import("@/components/tools/PdfToImageTool").then((m) => m.PdfToImageTool), { loading: ToolLoadingSkeleton });
const ImageToPdfTool = dynamic(() => import("@/components/tools/ImageToPdfTool").then((m) => m.ImageToPdfTool), { loading: ToolLoadingSkeleton });
const WatermarkPdfTool = dynamic(() => import("@/components/tools/WatermarkPdfTool").then((m) => m.WatermarkPdfTool), { loading: ToolLoadingSkeleton });
const PageNumbersTool = dynamic(() => import("@/components/tools/PageNumbersTool").then((m) => m.PageNumbersTool), { loading: ToolLoadingSkeleton });
const SignPdfTool = dynamic(() => import("@/components/tools/SignPdfTool").then((m) => m.SignPdfTool), { loading: ToolLoadingSkeleton });
const RedactPdfTool = dynamic(() => import("@/components/tools/RedactPdfTool").then((m) => m.RedactPdfTool), { loading: ToolLoadingSkeleton });
const ProtectPdfTool = dynamic(() => import("@/components/tools/ProtectPdfTool").then((m) => m.ProtectPdfTool), { loading: ToolLoadingSkeleton });
const UnlockPdfTool = dynamic(() => import("@/components/tools/UnlockPdfTool").then((m) => m.UnlockPdfTool), { loading: ToolLoadingSkeleton });
const CompressImageTool = dynamic(() => import("@/components/tools/CompressImageTool").then((m) => m.CompressImageTool), { loading: ToolLoadingSkeleton });
const ConvertImageTool = dynamic(() => import("@/components/tools/ConvertImageTool").then((m) => m.ConvertImageTool), { loading: ToolLoadingSkeleton });
const ResizeImageTool = dynamic(() => import("@/components/tools/ResizeImageTool").then((m) => m.ResizeImageTool), { loading: ToolLoadingSkeleton });
const StripExifTool = dynamic(() => import("@/components/tools/StripExifTool").then((m) => m.StripExifTool), { loading: ToolLoadingSkeleton });
const QrGeneratorTool = dynamic(() => import("@/components/tools/QrGeneratorTool").then((m) => m.QrGeneratorTool), { loading: ToolLoadingSkeleton });
const PasswordGeneratorTool = dynamic(() => import("@/components/tools/PasswordGeneratorTool").then((m) => m.PasswordGeneratorTool), { loading: ToolLoadingSkeleton });
const HashGeneratorTool = dynamic(() => import("@/components/tools/HashGeneratorTool").then((m) => m.HashGeneratorTool), { loading: ToolLoadingSkeleton });
const UuidGeneratorTool = dynamic(() => import("@/components/tools/UuidGeneratorTool").then((m) => m.UuidGeneratorTool), { loading: ToolLoadingSkeleton });
const WordCounterTool = dynamic(() => import("@/components/tools/WordCounterTool").then((m) => m.WordCounterTool), { loading: ToolLoadingSkeleton });
const CaseConverterTool = dynamic(() => import("@/components/tools/CaseConverterTool").then((m) => m.CaseConverterTool), { loading: ToolLoadingSkeleton });
const JsonFormatterTool = dynamic(() => import("@/components/tools/JsonFormatterTool").then((m) => m.JsonFormatterTool), { loading: ToolLoadingSkeleton });
const CsvToJsonTool = dynamic(() => import("@/components/tools/CsvToJsonTool").then((m) => m.CsvToJsonTool), { loading: ToolLoadingSkeleton });
const UnitConverterTool = dynamic(() => import("@/components/tools/UnitConverterTool").then((m) => m.UnitConverterTool), { loading: ToolLoadingSkeleton });
const PercentageCalculatorTool = dynamic(() => import("@/components/tools/PercentageCalculatorTool").then((m) => m.PercentageCalculatorTool), { loading: ToolLoadingSkeleton });
const AgeDateCalculatorTool = dynamic(() => import("@/components/tools/AgeDateCalculatorTool").then((m) => m.AgeDateCalculatorTool), { loading: ToolLoadingSkeleton });
const BmiCalculatorTool = dynamic(() => import("@/components/tools/BmiCalculatorTool").then((m) => m.BmiCalculatorTool), { loading: ToolLoadingSkeleton });
const LoanEmiCalculatorTool = dynamic(() => import("@/components/tools/LoanEmiCalculatorTool").then((m) => m.LoanEmiCalculatorTool), { loading: ToolLoadingSkeleton });
const ColorConverterTool = dynamic(() => import("@/components/tools/ColorConverterTool").then((m) => m.ColorConverterTool), { loading: ToolLoadingSkeleton });
const Base64Tool = dynamic(() => import("@/components/tools/Base64Tool").then((m) => m.Base64Tool), { loading: ToolLoadingSkeleton });
const UrlEncoderTool = dynamic(() => import("@/components/tools/UrlEncoderTool").then((m) => m.UrlEncoderTool), { loading: ToolLoadingSkeleton });
const JwtDecoderTool = dynamic(() => import("@/components/tools/JwtDecoderTool").then((m) => m.JwtDecoderTool), { loading: ToolLoadingSkeleton });
const MarkdownPreviewTool = dynamic(() => import("@/components/tools/MarkdownPreviewTool").then((m) => m.MarkdownPreviewTool), { loading: ToolLoadingSkeleton });
const TextDiffTool = dynamic(() => import("@/components/tools/TextDiffTool").then((m) => m.TextDiffTool), { loading: ToolLoadingSkeleton });
const RegexTesterTool = dynamic(() => import("@/components/tools/RegexTesterTool").then((m) => m.RegexTesterTool), { loading: ToolLoadingSkeleton });
const NumberBaseTool = dynamic(() => import("@/components/tools/NumberBaseTool").then((m) => m.NumberBaseTool), { loading: ToolLoadingSkeleton });
const TimestampTimezoneTool = dynamic(() => import("@/components/tools/TimestampTimezoneTool").then((m) => m.TimestampTimezoneTool), { loading: ToolLoadingSkeleton });
const FinanceSuiteTool = dynamic(() => import("@/components/tools/FinanceSuiteTool").then((m) => m.FinanceSuiteTool), { loading: ToolLoadingSkeleton });
const HealthFitnessTool = dynamic(() => import("@/components/tools/HealthFitnessTool").then((m) => m.HealthFitnessTool), { loading: ToolLoadingSkeleton });
const MathStatsTool = dynamic(() => import("@/components/tools/MathStatsTool").then((m) => m.MathStatsTool), { loading: ToolLoadingSkeleton });
const TextStudioTool = dynamic(() => import("@/components/tools/TextStudioTool").then((m) => m.TextStudioTool), { loading: ToolLoadingSkeleton });
const EditPdfTool = dynamic(() => import("@/components/tools/EditPdfTool").then((m) => m.EditPdfTool), { loading: ToolLoadingSkeleton });
const PdfToExcelTool = dynamic(() => import("@/components/tools/PdfToExcelTool").then((m) => m.PdfToExcelTool), { loading: ToolLoadingSkeleton });
const PassportPhotoTool = dynamic(() => import("@/components/tools/PassportPhotoTool").then((m) => m.PassportPhotoTool), { loading: ToolLoadingSkeleton });
const ImageToTextTool = dynamic(() => import("@/components/tools/ImageToTextTool").then((m) => m.ImageToTextTool), { loading: ToolLoadingSkeleton });
const ComparePdfTool = dynamic(() => import("@/components/tools/ComparePdfTool").then((m) => m.ComparePdfTool), { loading: ToolLoadingSkeleton });

export function ToolRenderer({
  slug,
  baseSlug,
  presetConfig,
}: {
  slug: string;
  baseSlug?: string;
  presetConfig?: Record<string, string | number | boolean>;
}) {
  const effective = baseSlug || slug;
  const cfg = presetConfig || {};

  switch (effective) {
    case "merge-pdf":
      return <MergePdfTool />;
    case "split-pdf":
      return <SplitPdfTool />;
    case "organize-pdf":
      return <OrganizePdfTool />;
    case "compress-pdf":
      return (
        <CompressPdfTool
          targetKb={typeof cfg.targetKb === "number" ? cfg.targetKb : undefined}
        />
      );
    case "rotate-pdf":
      return <RotatePdfTool />;
    case "crop-pdf":
      return (
        <CropPdfTool
          defaultTop={typeof cfg.top === "number" ? cfg.top : 5}
          defaultBottom={typeof cfg.bottom === "number" ? cfg.bottom : 5}
          defaultLeft={typeof cfg.left === "number" ? cfg.left : 5}
          defaultRight={typeof cfg.right === "number" ? cfg.right : 5}
        />
      );
    case "pdf-to-text":
      return <PdfToTextTool />;
    case "pdf-to-image":
      return (
        <PdfToImageTool
          defaultFormat={cfg.defaultFormat === "png" ? "png" : "jpeg"}
        />
      );
    case "image-to-pdf":
      return <ImageToPdfTool />;
    case "watermark-pdf":
      return (
        <WatermarkPdfTool
          defaultText={
            typeof cfg.defaultText === "string" ? cfg.defaultText : "CONFIDENTIAL"
          }
          defaultColor={
            typeof cfg.defaultColor === "string" ? cfg.defaultColor : "#dc2626"
          }
        />
      );
    case "page-numbers":
      return <PageNumbersTool />;
    case "sign-pdf":
      return <SignPdfTool />;
    case "redact-pdf":
      return <RedactPdfTool />;
    case "protect-pdf":
      return <ProtectPdfTool />;
    case "unlock-pdf":
      return <UnlockPdfTool />;
    case "compress-image":
      return <CompressImageTool />;
    case "convert-image":
      return (
        <ConvertImageTool
          defaultFormat={
            cfg.defaultFormat === "jpeg" || cfg.defaultFormat === "webp"
              ? cfg.defaultFormat
              : "png"
          }
        />
      );
    case "resize-image":
      return <ResizeImageTool />;
    case "strip-exif":
      return <StripExifTool />;
    case "qr-generator":
      return (
        <QrGeneratorTool
          defaultMode={
            cfg.defaultMode === "wifi" ||
            cfg.defaultMode === "whatsapp" ||
            cfg.defaultMode === "text"
              ? cfg.defaultMode
              : "url"
          }
        />
      );
    case "password-generator":
      return <PasswordGeneratorTool />;
    case "hash-generator":
      return <HashGeneratorTool />;
    case "uuid-generator":
      return <UuidGeneratorTool />;
    case "word-counter":
      return <WordCounterTool />;
    case "case-converter":
      return <CaseConverterTool />;
    case "json-formatter":
      return <JsonFormatterTool />;
    case "csv-to-json":
      return <CsvToJsonTool />;
    case "unit-converter":
      return (
        <UnitConverterTool
          defaultCategory={
            typeof cfg.defaultCategory === "string"
              ? (cfg.defaultCategory as
                  | "length"
                  | "weight"
                  | "temperature"
                  | "data"
                  | "volume"
                  | "speed"
                  | "area"
                  | "time")
              : "length"
          }
          defaultFrom={
            typeof cfg.defaultFrom === "string" ? cfg.defaultFrom : undefined
          }
          defaultTo={
            typeof cfg.defaultTo === "string" ? cfg.defaultTo : undefined
          }
        />
      );
    case "percentage-calculator":
      return (
        <PercentageCalculatorTool
          defaultMode={
            cfg.defaultMode === "discount" ||
            cfg.defaultMode === "tax" ||
            cfg.defaultMode === "margin"
              ? cfg.defaultMode
              : "percent"
          }
        />
      );
    case "age-date-calculator":
      return <AgeDateCalculatorTool />;
    case "bmi-calculator":
      return <BmiCalculatorTool />;
    case "loan-emi-calculator":
      return (
        <LoanEmiCalculatorTool
          defaultPrincipal={
            typeof cfg.defaultPrincipal === "number" ? cfg.defaultPrincipal : 25000
          }
          defaultRate={
            typeof cfg.defaultRate === "number" ? cfg.defaultRate : 8.5
          }
          defaultYears={
            typeof cfg.defaultYears === "number" ? cfg.defaultYears : 5
          }
        />
      );
    case "color-converter":
      return <ColorConverterTool />;
    case "base64-tool":
      return (
        <Base64Tool
          defaultMode={
            cfg.defaultMode === "decode" || cfg.defaultMode === "file"
              ? cfg.defaultMode
              : "encode"
          }
        />
      );
    case "url-encoder":
      return (
        <UrlEncoderTool
          defaultMode={cfg.defaultMode === "decode" ? "decode" : "encode"}
        />
      );
    case "jwt-decoder":
      return <JwtDecoderTool />;
    case "markdown-preview":
      return <MarkdownPreviewTool />;
    case "text-diff":
      return <TextDiffTool />;
    case "regex-tester":
      return <RegexTesterTool />;
    case "number-base-converter":
      return (
        <NumberBaseTool
          defaultMode={
            cfg.defaultMode === "bin" ||
            cfg.defaultMode === "hex" ||
            cfg.defaultMode === "oct" ||
            cfg.defaultMode === "text"
              ? cfg.defaultMode
              : "dec"
          }
        />
      );
    case "timestamp-converter":
      return (
        <TimestampTimezoneTool
          defaultZone={
            typeof cfg.defaultZone === "string" ? cfg.defaultZone : "Asia/Kolkata"
          }
        />
      );
    case "finance-calculator":
      return (
        <FinanceSuiteTool
          defaultMode={
            cfg.defaultMode === "sip" ||
            cfg.defaultMode === "roi" ||
            cfg.defaultMode === "salary"
              ? cfg.defaultMode
              : "compound"
          }
        />
      );
    case "calorie-tdee-calculator":
      return <HealthFitnessTool />;
    case "math-stats-calculator":
      return (
        <MathStatsTool
          defaultMode={
            cfg.defaultMode === "ratio" || cfg.defaultMode === "prime"
              ? cfg.defaultMode
              : "stats"
          }
        />
      );
    case "text-studio":
      return (
        <TextStudioTool
          defaultAction={
            cfg.defaultAction === "reverse" ||
            cfg.defaultAction === "sort" ||
            cfg.defaultAction === "emails" ||
            cfg.defaultAction === "urls" ||
            cfg.defaultAction === "morse" ||
            cfg.defaultAction === "rot13" ||
            cfg.defaultAction === "lorem"
              ? cfg.defaultAction
              : "slug"
          }
        />
      );
    case "edit-pdf":
      return <EditPdfTool />;
    case "pdf-to-excel":
      return <PdfToExcelTool />;
    case "passport-photo-maker":
      return <PassportPhotoTool />;
    case "image-to-text":
      return <ImageToTextTool />;
    case "compare-pdf":
      return <ComparePdfTool />;
    default:
      return null;
  }
}
