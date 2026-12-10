"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Send, AlertCircle, Loader2 } from "lucide-react";
import { trackLead } from "@/lib/track";
import { PROJECT_TYPES, BUDGET_RANGES } from "@/lib/site-defaults";

const TRACKING_KEYS = ["utm_source", "utm_campaign", "utm_medium", "utm_term", "gclid", "fbclid"] as const;

// Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6-9.
const IN_MOBILE_RE = /^(?:\+?91|0)?[6-9]\d{9}$/;

interface ContactFormProps {
  /** Pre-selects "What do you need?" (must match a PROJECT_TYPES value). */
  defaultProjectType?: string;
  /** Recorded as the campaign when the visitor arrived without utm_campaign (e.g. "landing:clinic-website"). */
  source?: string;
  submitLabel?: string;
}

function readTracking(searchParams: URLSearchParams): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of TRACKING_KEYS) {
    let val = searchParams.get(key) || "";
    try {
      if (!val) val = sessionStorage.getItem(`lead_${key}`) || "";
    } catch {}
    if (val) out[key] = val.slice(0, 200);
  }
  return out;
}

function ContactFormInner({ defaultProjectType, source, submitLabel }: ContactFormProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const typeParam = searchParams.get("type") || "";
  const initialType =
    PROJECT_TYPES.find((t) => t.value === typeParam)?.value ||
    PROJECT_TYPES.find((t) => t.value === defaultProjectType)?.value ||
    PROJECT_TYPES[0].value;
  const initialRef = searchParams.get("ref") || "";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: initialType,
    budgetRange: "Not sure yet",
    message: initialRef ? `I'm interested in something similar to "${initialRef}".` : "",
    website_hp: "", // honeypot — real visitors never see or fill this
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // When the form appeared: bots submit instantly, people take a few seconds.
  const [startedAt] = useState(() => Date.now());

  // Remember ad click IDs for the session so they survive clicking around before submitting.
  useEffect(() => {
    for (const key of TRACKING_KEYS) {
      const val = searchParams.get(key);
      if (val) {
        try {
          sessionStorage.setItem(`lead_${key}`, val);
        } catch {}
      }
    }
  }, [searchParams]);

  const update = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanPhone = formData.phone.replace(/[\s-()]/g, "");
    if (!IN_MOBILE_RE.test(cleanPhone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    try {
      const t = readTracking(searchParams);
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          phone: cleanPhone,
          utmSource: t.utm_source || (t.gclid ? "google-ads" : t.fbclid ? "meta-ads" : ""),
          utmCampaign: t.utm_campaign || source || "",
          utmMedium: t.utm_medium || "",
          utmTerm: t.utm_term || "",
          gclid: t.gclid || "",
          pageUrl: typeof window !== "undefined" ? window.location.pathname : "",
          elapsedMs: Date.now() - startedAt,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send your enquiry.");

      // Conversion fires only after the lead is saved (not on /thank-you page views).
      trackLead({ projectType: formData.projectType, budgetRange: formData.budgetRange, leadId: data.leadId });
      router.push(`/thank-you?type=${encodeURIComponent(formData.projectType)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again or WhatsApp me.");
      setLoading(false);
    }
  };

  const inputCls =
    "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#c5a059] focus:bg-white transition-colors";
  const labelCls = "text-xs font-semibold text-slate-700 uppercase tracking-wider block";

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xl space-y-5 bg-white/95"
    >
      {error && (
        <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="lead-name" className={labelCls}>Your Name *</label>
          <input id="lead-name" type="text" required autoComplete="name" maxLength={120}
            placeholder="Your name" value={formData.name} onChange={update("name")} className={inputCls} />
        </div>
        <div className="space-y-2">
          <label htmlFor="lead-phone" className={labelCls}>WhatsApp / Mobile Number *</label>
          <input id="lead-phone" type="tel" required inputMode="tel" autoComplete="tel" maxLength={16}
            placeholder="98XXXXXXXX" value={formData.phone} onChange={update("phone")} className={inputCls} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="lead-type" className={labelCls}>What Do You Need? *</label>
          <select id="lead-type" value={formData.projectType} onChange={update("projectType")} className={inputCls}>
            {PROJECT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="lead-budget" className={labelCls}>Budget</label>
          <select id="lead-budget" value={formData.budgetRange} onChange={update("budgetRange")} className={inputCls}>
            {BUDGET_RANGES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="lead-email" className={labelCls}>Email (optional)</label>
        <input id="lead-email" type="email" autoComplete="email" maxLength={200}
          placeholder="you@business.com" value={formData.email} onChange={update("email")} className={inputCls} />
      </div>

      <div className="space-y-2">
        <label htmlFor="lead-message" className={labelCls}>Business Name & Requirement (optional)</label>
        <textarea id="lead-message" rows={3} maxLength={5000}
          placeholder="e.g. Sri Balaji Dental Clinic, Velachery — need a website with appointment booking"
          value={formData.message} onChange={update("message")} className={inputCls} />
      </div>

      {/* Honeypot (anti-spam) */}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website_hp" tabIndex={-1} autoComplete="off"
          value={formData.website_hp} onChange={update("website_hp")} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4af37] text-slate-950 font-bold text-sm hover:opacity-95 transition-all shadow-lg shadow-[#c5a059]/20 flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>{submitLabel || "Get My Free Quote"}</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
      <p className="text-[11px] text-slate-500 text-center">
        I&apos;ll reply on WhatsApp. Your details are never shared or sold.
      </p>
    </form>
  );
}

export function ContactForm(props: ContactFormProps) {
  return (
    <Suspense fallback={<div className="text-center p-8 text-slate-400">Loading form...</div>}>
      <ContactFormInner {...props} />
    </Suspense>
  );
}
