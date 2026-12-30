import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { ALL_TOOL_ROUTES } from "@/lib/presets";

const TOOL_COUNT = `${ALL_TOOL_ROUTES.length.toLocaleString()}+`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const displayFont = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const editorialSerif = Instrument_Serif({
  variable: "--font-serif-editorial",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Pagyx — 100% Free, Offline, Privacy-First Tools",
    template: "%s | Pagyx",
  },
  description: `${TOOL_COUNT} completely free, private PDF, Image, QR, Calculator, Text & Dev tools running 100% in your browser. Your files never leave your device.`,
  keywords: [
    "Pagyx",
    "free private pdf tools",
    "offline pdf editor",
    "redact pdf offline",
    "crop pdf locally",
    "pdf to word offline",
    "organize pdf pages",
    "merge pdf without uploading",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Pagyx — Your Files Stay Yours. Always Fast. Always Free.",
    description: `${TOOL_COUNT} fast PDF, Image, QR, Calculator & Dev tools running 100% locally in your browser. Free forever, zero uploads.`,
    type: "website",
  },
  verification: {
    google: [
      "-S6eWFp5-boKkhu3kwWI94ho8v3ddsNJK6WrCvqCEYk",
      "Q7rvlEZwFoxxKNddoBw9FkTwQ_5M7vpyGy-CLu6EN6w",
    ],
  },
  other: {
    "google-adsense-account": "ca-pub-6627407422593714",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${displayFont.variable} ${editorialSerif.variable} h-full antialiased`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6627407422593714"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
