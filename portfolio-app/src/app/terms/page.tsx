import { DEFAULT_PHONE } from "@/lib/site-defaults";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, FileCheck, Scale, Lock } from "lucide-react";
import { getSafePageBySlug, getSafeSiteSettings, DEFAULT_TERMS_PAGE } from "@/lib/db";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const page = await getSafePageBySlug("terms");
  return {
    title: page?.metaTitle || "Terms and Conditions | GrowthSite",
    description: page?.metaDescription || "Terms and Conditions for web development services provided by Prasanth – Web Developer.",
    alternates: { canonical: "/terms" },
  };
}

export default async function TermsPage() {
  const page = (await getSafePageBySlug("terms")) || DEFAULT_TERMS_PAGE;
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
          <Scale className="w-3.5 h-3.5" />
          <span>Client Agreement & Legal Terms</span>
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
          <FileCheck className="w-5 h-5 text-[#c5a059]" />
          <h4 className="text-sm font-bold text-[#0a192f]">100% Code Ownership</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Full ownership of final custom code and assets transferred to you upon complete project payment.
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-2 bg-white/95">
          <ShieldCheck className="w-5 h-5 text-blue-600" />
          <h4 className="text-sm font-bold text-[#0a192f]">6-Month Bug-Fix Warranty</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Bugs in my work are fixed free for 6 months after launch. Website changes are free for the first month.
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-2 bg-white/95">
          <Lock className="w-5 h-5 text-amber-600" />
          <h4 className="text-sm font-bold text-[#0a192f]">Strict Confidentiality</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your proprietary business information, credentials, and data are strictly safeguarded under NDA terms.
          </p>
        </div>
      </div>

      {/* Main Content Render */}
      <div className="glass-card p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-lg space-y-6 text-sm text-slate-700 leading-relaxed bg-white/95">
        <div className="prose max-w-none text-slate-700 text-sm leading-relaxed whitespace-pre-line space-y-4">
          {page.content}
        </div>

        {/* Contact Footer Box */}
        <div className="pt-6 border-t border-slate-200">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1 font-mono text-slate-800">
            <div>Prasanth – Web Developer & Digital Marketer</div>
            <div>Official Email: {developerEmail}</div>
            <div>Direct Phone: {developerPhone}</div>
            <div>Jurisdiction: Chennai, Tamil Nadu, India</div>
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
