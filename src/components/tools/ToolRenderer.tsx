"use client";

import { MergePdfTool } from "@/components/tools/MergePdfTool";
import { SplitPdfTool } from "@/components/tools/SplitPdfTool";
import { OrganizePdfTool } from "@/components/tools/OrganizePdfTool";
import { CompressPdfTool } from "@/components/tools/CompressPdfTool";
import { RotatePdfTool } from "@/components/tools/RotatePdfTool";
import { CropPdfTool } from "@/components/tools/CropPdfTool";
import { PdfToTextTool } from "@/components/tools/PdfToTextTool";
import { PdfToImageTool } from "@/components/tools/PdfToImageTool";
import { ImageToPdfTool } from "@/components/tools/ImageToPdfTool";
import { WatermarkPdfTool } from "@/components/tools/WatermarkPdfTool";
import { PageNumbersTool } from "@/components/tools/PageNumbersTool";
import { SignPdfTool } from "@/components/tools/SignPdfTool";
import { RedactPdfTool } from "@/components/tools/RedactPdfTool";
import { ProtectPdfTool } from "@/components/tools/ProtectPdfTool";
import { UnlockPdfTool } from "@/components/tools/UnlockPdfTool";
import { CompressImageTool } from "@/components/tools/CompressImageTool";
import { ConvertImageTool } from "@/components/tools/ConvertImageTool";
import { ResizeImageTool } from "@/components/tools/ResizeImageTool";
import { StripExifTool } from "@/components/tools/StripExifTool";
import { QrGeneratorTool } from "@/components/tools/QrGeneratorTool";
import { PasswordGeneratorTool } from "@/components/tools/PasswordGeneratorTool";
import { HashGeneratorTool } from "@/components/tools/HashGeneratorTool";
import { UuidGeneratorTool } from "@/components/tools/UuidGeneratorTool";
import { WordCounterTool } from "@/components/tools/WordCounterTool";
import { CaseConverterTool } from "@/components/tools/CaseConverterTool";
import { JsonFormatterTool } from "@/components/tools/JsonFormatterTool";
import { CsvToJsonTool } from "@/components/tools/CsvToJsonTool";
import { UnitConverterTool } from "@/components/tools/UnitConverterTool";
import { PercentageCalculatorTool } from "@/components/tools/PercentageCalculatorTool";
import { AgeDateCalculatorTool } from "@/components/tools/AgeDateCalculatorTool";
import { BmiCalculatorTool } from "@/components/tools/BmiCalculatorTool";
import { LoanEmiCalculatorTool } from "@/components/tools/LoanEmiCalculatorTool";
import { ColorConverterTool } from "@/components/tools/ColorConverterTool";
import { Base64Tool } from "@/components/tools/Base64Tool";
import { UrlEncoderTool } from "@/components/tools/UrlEncoderTool";
import { JwtDecoderTool } from "@/components/tools/JwtDecoderTool";
import { MarkdownPreviewTool } from "@/components/tools/MarkdownPreviewTool";
import { TextDiffTool } from "@/components/tools/TextDiffTool";
import { RegexTesterTool } from "@/components/tools/RegexTesterTool";
import { NumberBaseTool } from "@/components/tools/NumberBaseTool";
import { TimestampTimezoneTool } from "@/components/tools/TimestampTimezoneTool";
import { FinanceSuiteTool } from "@/components/tools/FinanceSuiteTool";
import { HealthFitnessTool } from "@/components/tools/HealthFitnessTool";
import { MathStatsTool } from "@/components/tools/MathStatsTool";
import { TextStudioTool } from "@/components/tools/TextStudioTool";
import { EditPdfTool } from "@/components/tools/EditPdfTool";
import { PdfToExcelTool } from "@/components/tools/PdfToExcelTool";
import { PassportPhotoTool } from "@/components/tools/PassportPhotoTool";
import { ImageToTextTool } from "@/components/tools/ImageToTextTool";
import { ComparePdfTool } from "@/components/tools/ComparePdfTool";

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
