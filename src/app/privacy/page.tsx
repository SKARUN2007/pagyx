import type { Metadata } from "next";
import Link from "next/link";
import { ALL_TOOL_ROUTES } from "@/lib/presets";

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_SPONSOR_EMAIL || "arun.amuthan2007@gmail.com";

export const metadata: Metadata = {
  title: "Privacy Policy — Zero-Upload Architecture",
  description:
    "Pagyx processes all files 100% locally in your browser. Zero files are ever uploaded, stored, or viewed by any server.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950">
            1. Zero-Upload Local Processing
          </h2>
          <p>
            Every PDF, image, text, QR code, and developer tool on Pagyx runs{" "}
            <strong>100% locally inside your web browser</strong>. We do not
            operate file-upload servers, and your documents, images, passwords,
            or tokens are never transmitted to Pagyx or any third party.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950">
            2. No Accounts or File Storage
          </h2>
          <p>
            You can use all {ALL_TOOL_ROUTES.length.toLocaleString()}+ tools on Pagyx without creating an account or
            providing an email address. All files remain strictly in your
            device&apos;s temporary browser memory and are discarded as soon as
            you close or refresh the tab.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950">
            3. Advertising, Sponsors &amp; Analytics
          </h2>
          <p>
            To keep Pagyx 100% free forever, we may display privacy-respecting
            sponsorships, partner recommendations, or third-party advertisements
            (such as Google AdSense). Third-party ad networks may use cookies to
            serve relevant ads based on your prior visits. You can opt out of
            personalized advertising anytime via your browser settings or{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-600 underline"
            >
              Google Ads Settings
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950">
            4. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, reach us via
            our{" "}
            <Link href="/about" className="font-semibold text-indigo-600 underline">
              About &amp; Contact page
            </Link>{" "}
            or email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-indigo-600 underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
