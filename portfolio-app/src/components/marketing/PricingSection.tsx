import { CheckCircle2, ShieldCheck } from "lucide-react";
import { PACKAGES, CLINIC_PACKAGE, CARE_PLAN, GUARANTEES } from "@/lib/site-defaults";

type PackageId = (typeof PACKAGES)[number]["id"] | typeof CLINIC_PACKAGE.id;

/**
 * The 3 fixed-price packages + care plan. highlight="clinic" also adds the clinic package. Prices come from src/lib/site-defaults.ts.
 * `ctaHref` is where each "Get a Quote" button goes (e.g. "#lead-form" or "/contact").
 */
export function PricingSection({
  highlight = "business",
  ctaHref = "/contact",
  title = "Simple, Fixed Pricing",
  subtitle = "No hourly billing, no surprises. Prices include GST, and your first year of domain and hosting is free.",
  id = "pricing",
}: {
  highlight?: PackageId;
  ctaHref?: string;
  title?: string;
  subtitle?: string;
  id?: string;
}) {
  // The clinic package sits before "Website + Leads", which keeps prices in ascending order.
  const packages = highlight === "clinic" ? [...PACKAGES.slice(0, 2), CLINIC_PACKAGE, ...PACKAGES.slice(2)] : PACKAGES;
  return (
    <section id={id} className="bg-slate-50 border-y border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">{title}</h2>
          <p className="text-sm text-slate-600">{subtitle}</p>
        </div>
        <div className={`grid grid-cols-1 gap-6 items-stretch ${packages.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
          {packages.map((pkg) => {
            const isHighlighted = pkg.id === highlight;
            const href = ctaHref.startsWith("#")
              ? ctaHref
              : `${ctaHref}?type=${encodeURIComponent(pkg.id === "growth" ? "Website + Ads" : "Business Website")}`;
            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-6 sm:p-7 flex flex-col bg-white ${
                  isHighlighted
                    ? "border-2 border-amber-400 shadow-xl shadow-amber-500/10"
                    : "border border-slate-200 shadow-sm"
                }`}
              >
                {isHighlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-amber-500 text-white text-[11px] font-bold whitespace-nowrap">
                    {pkg.id === "clinic" ? "Best for clinics" : "Most popular"}
                  </span>
                )}
                <h3 className="text-lg font-bold text-[#0a192f]">{pkg.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{pkg.bestFor}</p>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-[#0a192f]">{pkg.price}</span>
                  <span className="text-xs text-slate-500">{pkg.note}</span>
                </div>
                <p className="text-xs font-semibold text-amber-700 mt-1">{pkg.timeline}</p>
                <ul className="mt-5 space-y-2.5 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={href}
                  className={`mt-6 w-full py-3 rounded-xl text-sm font-bold text-center transition-all ${
                    isHighlighted
                      ? "bg-gradient-to-r from-[#c5a059] to-[#d4af37] text-slate-950 hover:opacity-95"
                      : "bg-slate-100 text-[#0a192f] hover:bg-slate-200"
                  }`}
                >
                  Get a Quote
                </a>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {GUARANTEES.map((g) => (
            <div key={g.title} className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4">
              <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#0a192f]">{g.title}</p>
                <p className="text-xs text-slate-600 mt-0.5">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-slate-500 mt-6">
          All prices include GST. Your 1st year of domain &amp; hosting is free, with free changes for 1 month and bug fixes for 6 months after launch. From year 2: optional{" "}
          {CARE_PLAN.name} {CARE_PLAN.price} ({CARE_PLAN.features.join(" · ")}), or just renew your domain yourself
          (about ₹1,000/year). Online stores and custom software are quoted after a free call.
        </p>
      </div>
    </section>
  );
}
