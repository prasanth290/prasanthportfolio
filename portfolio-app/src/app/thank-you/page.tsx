import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { getSafeSiteSettings } from "@/lib/db";
import { getContactLinks } from "@/lib/contact-links";
import { PROCESS_STEPS } from "@/components/marketing/ProcessSteps";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";

export const metadata: Metadata = {
  title: "Thank You — Enquiry Received | GrowthSite",
  description: "Your enquiry has been received. I'll reply on WhatsApp shortly.",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage() {
  const settings = await getSafeSiteSettings();
  const { whatsappHref } = getContactLinks(
    settings,
    "Hi Prasanth, I just sent an enquiry on your website."
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="rounded-3xl border border-amber-200 bg-gradient-to-b from-amber-50 to-white p-8 sm:p-12 text-center space-y-5 shadow-sm">
        <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0a192f] tracking-tight">Thank you! I&apos;ve got your enquiry.</h1>
        <p className="text-slate-600 leading-relaxed">
          I&apos;ll look at your requirement and reply on WhatsApp with suggestions and a price — usually within a few
          hours. Want a faster answer? Message me now.
        </p>
        <TrackedContactLink
          channel="whatsapp"
          href={whatsappHref}
          className="inline-flex px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-bold hover:brightness-95 items-center gap-2"
        >
          <MessageCircle className="w-5 h-5" /> Message Me on WhatsApp
        </TrackedContactLink>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#0a192f] text-center">What happens next</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PROCESS_STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 font-extrabold flex items-center justify-center">
                {s.n}
              </span>
              <h3 className="font-bold text-[#0a192f] mt-3 text-sm">{s.title}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center">
        <Link href="/services" className="text-sm font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1">
          Meanwhile, see packages &amp; pricing <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
