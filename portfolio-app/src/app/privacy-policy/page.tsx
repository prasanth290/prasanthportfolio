import { DEFAULT_PHONE } from "@/lib/site-defaults";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Lock, EyeOff, FileText } from "lucide-react";
import { getSafePageBySlug, getSafeSiteSettings, DEFAULT_PRIVACY_POLICY_PAGE } from "@/lib/db";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const page = await getSafePageBySlug("privacy-policy");
  return {
    title: page?.metaTitle || "Privacy Policy | GrowthSite",
    description: page?.metaDescription || "Privacy Policy for Prasanth – Web Developer.",
    alternates: { canonical: "/privacy-policy" },
  };
}

export default async function PrivacyPolicyPage() {
  const page = (await getSafePageBySlug("privacy-policy")) || DEFAULT_PRIVACY_POLICY_PAGE;
  const settings = await getSafeSiteSettings();

  const developerEmail = settings.contact_email || "prasanthofficial08@gmail.com";
  const developerPhone = settings.contact_phone || settings.whatsapp_number || DEFAULT_PHONE;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Back button */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#c5a059] text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Transparency & Data Protection</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0a192f] tracking-tight">
          {page.title}
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm font-mono">
          Last updated: {formatLegalDate("updatedAt" in page ? page.updatedAt : null)} | Effective Date: Immediately
        </p>
      </div>

      {/* Highlights Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-2 bg-white/95">
          <Lock className="w-5 h-5 text-[#c5a059]" />
          <h4 className="text-sm font-bold text-[#0a192f]">Strict Confidentiality</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your project details, business ideas, and contact information are protected with high-grade security standards.
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-2 bg-white/95">
          <EyeOff className="w-5 h-5 text-blue-600" />
          <h4 className="text-sm font-bold text-[#0a192f]">Zero Data Selling</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            I do not sell, rent, or monetize your personal information or contact details to any third-party brokers.
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-2 bg-white/95">
          <FileText className="w-5 h-5 text-amber-600" />
          <h4 className="text-sm font-bold text-[#0a192f]">DPDP Act 2023 Compliant</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Respecting user privacy rights under India&apos;s Digital Personal Data Protection Act, 2023.
          </p>
        </div>
      </div>

      {/* Main Content Render */}
      <div className="glass-card p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-lg space-y-6 text-sm text-slate-700 leading-relaxed bg-white/95">
        <div className="prose max-w-none text-slate-700 text-sm leading-relaxed whitespace-pre-line space-y-4">
          {page.content}
        </div>

        {/* Quick Contact Footer Box */}
        <div className="pt-6 border-t border-slate-200">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1 font-mono text-slate-800">
            <div>Prasanth – Web Developer & Digital Marketer</div>
            <div>Official Email: {developerEmail}</div>
            <div>Direct Phone: {developerPhone}</div>
            <div>Location: Chennai, Tamil Nadu, India</div>
            <div>Website: https://growthsite.in</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Shows the date the page was last saved in Admin → Pages; the built-in default text was last revised on 8 Oct 2026.
function formatLegalDate(updatedAt: Date | string | null | undefined): string {
  const date = updatedAt ? new Date(updatedAt) : new Date("2026-10-08");
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
}
