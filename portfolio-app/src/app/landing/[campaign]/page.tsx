import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/image-hosts";
import type { Metadata } from "next";
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  ArrowRight,
  XCircle,
  Sparkles,
  ShieldCheck,
  UserCheck,
  Megaphone,
  Wallet,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { getSafeProjects, getSafeSiteSettings } from "@/lib/db";
import { getContactLinks } from "@/lib/contact-links";
import { PricingSection } from "@/components/marketing/PricingSection";
import { ProcessSteps } from "@/components/marketing/ProcessSteps";
import { LANDING_CAMPAIGNS, DEFAULT_CITY, resolveCity, withCity } from "@/lib/landing-campaigns";

type Props = {
  params: Promise<{ campaign: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export function generateStaticParams() {
  return Object.keys(LANDING_CAMPAIGNS).map((campaign) => ({ campaign }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { campaign } = await params;
  const config = LANDING_CAMPAIGNS[campaign];
  if (!config) return { title: "Page not found" };
  const city = resolveCity((await searchParams).city);
  return {
    title: withCity(config.metaTitle, city),
    description: withCity(config.metaDescription, city),
    // Ad-only pages: keep them out of Google's organic index so they don't compete with your main pages.
    robots: { index: false, follow: true },
    alternates: { canonical: `/landing/${config.slug}` },
  };
}

export default async function CampaignLandingPage({ params, searchParams }: Props) {
  const { campaign } = await params;
  const config = LANDING_CAMPAIGNS[campaign];
  if (!config) notFound();

  const city = resolveCity((await searchParams).city);
  const [settings, projects] = await Promise.all([getSafeSiteSettings(), getSafeProjects()]);

  const { phone, callHref, whatsappHref } = getContactLinks(settings, config.whatsappMessage);
  const source = `landing:${config.slug}${city !== DEFAULT_CITY ? `:${city.toLowerCase()}` : ""}`;
  const recentWork = projects.slice(0, 3);

  return (
    <div className="pb-24 lg:pb-0">
      {/* ── Hero + form (above the fold on desktop) ───────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/70 via-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-200 text-amber-800 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              {withCity(config.badge, city)}
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0a192f] tracking-tight leading-[1.1]">
              {withCity(config.headline, city)}
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              {withCity(config.subheadline, city)}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {config.bullets.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <TrackedContactLink
                channel="whatsapp"
                href={whatsappHref}
                className="px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:brightness-95 transition-all shadow-lg shadow-green-500/20 inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Me Now</span>
              </TrackedContactLink>
              <TrackedContactLink
                channel="phone"
                href={callHref}
                className="px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-[#0a192f] font-semibold text-sm hover:border-amber-400 transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Call {phone}</span>
              </TrackedContactLink>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500 pt-2">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-amber-600" /> Fixed price, no hidden charges</span>
              <span className="inline-flex items-center gap-1.5"><Wallet className="w-4 h-4 text-amber-600" /> Pay 50% now, 50% on approval</span>
              <span className="inline-flex items-center gap-1.5"><UserCheck className="w-4 h-4 text-amber-600" /> Free consultation</span>
            </div>
          </div>

          <div id="lead-form" className="lg:col-span-5 scroll-mt-24 space-y-3">
            <div className="text-center lg:text-left">
              <h2 className="text-xl font-extrabold text-[#0a192f]">Get a Free Quote in a Few Hours</h2>
              <p className="text-xs text-slate-500 mt-1">Tell me what you need — I&apos;ll WhatsApp you with a price and timeline.</p>
            </div>
            <ContactForm defaultProjectType={config.projectType} source={source} submitLabel="Get My Free Quote" />
          </div>
        </div>
      </section>

      {/* ── Problems → solutions ───────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">Sound Familiar?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {config.painPoints.map((p) => (
            <div key={p.problem} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
              <div className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>{p.problem}</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-600 pt-4 border-t border-slate-100">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{p.solution}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PricingSection highlight={config.highlightPackage} ctaHref="#lead-form" />

      {/* ── Recent work (shows automatically once projects are published in Admin) ── */}
      {recentWork.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">Recent Work</h2>
            <Link href="/projects" className="text-sm font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentWork.map((p) => (
              <Link key={p.id} href={`/projects/${p.slug}`} className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow">
                <div className="relative aspect-[16/10] bg-slate-100">
                  <Image src={p.coverImage}
                    unoptimized={needsUnoptimized(p.coverImage)} alt={p.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0a192f]">{p.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 line-clamp-2">{p.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ProcessSteps />

      {/* ── Why me ─────────────────────────────────────────────────────────────── */}
      <section className="bg-[#0a192f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: UserCheck, t: "You talk to the person building it", d: "No sales team or middlemen. Your WhatsApp goes straight to me." },
            { icon: Megaphone, t: "Developer + marketer", d: "I also run Google & Meta ads, so your site is built to bring enquiries — not just to look nice." },
            { icon: Sparkles, t: "You own everything", d: "Domain in your name, full access, no lock-in. Leave any time and take it with you." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="space-y-3">
              <Icon className="w-7 h-7 text-amber-400" />
              <h3 className="font-bold text-lg">{t}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] text-center mb-8">Common Questions</h2>
        <div className="space-y-3">
          {config.faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-[#0a192f] text-sm sm:text-base">
                {f.q}
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-slate-600 leading-relaxed mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Final CTA ──────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-white border border-amber-200 p-8 sm:p-12 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">Ready to Get Started?</h2>
          <p className="text-slate-600 text-sm sm:text-base">Free consultation. No obligation. Reply on WhatsApp, usually within a few hours.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#lead-form" className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4af37] text-slate-950 font-bold text-sm hover:opacity-95">
              Get My Free Quote
            </a>
            <TrackedContactLink
              channel="whatsapp"
              href={whatsappHref}
              className="px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:brightness-95 inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </TrackedContactLink>
          </div>
        </div>
      </section>

      {/* ── Sticky mobile action bar ───────────────────────────────────────────── */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 p-3 grid grid-cols-3 gap-2 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <TrackedContactLink channel="phone" href={callHref} className="py-3 rounded-xl bg-slate-100 text-[#0a192f] text-xs font-bold flex items-center justify-center gap-1.5">
          <Phone className="w-4 h-4" /> Call
        </TrackedContactLink>
        <TrackedContactLink channel="whatsapp" href={whatsappHref} className="py-3 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-1.5">
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </TrackedContactLink>
        <a href="#lead-form" className="py-3 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4af37] text-slate-950 text-xs font-bold flex items-center justify-center">
          Free Quote
        </a>
      </div>
    </div>
  );
}
