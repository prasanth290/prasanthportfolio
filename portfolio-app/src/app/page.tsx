import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Stethoscope,
  UtensilsCrossed,
  Building2,
  GraduationCap,
  Store,
  Scissors,
  Wrench,
  Rocket,
  Globe,
  Megaphone,
  ShoppingCart,
  CalendarCheck,
  UserCheck,
  ShieldCheck,
  IndianRupee,
  KeyRound,
  CheckCircle2,
  MapPin,
  Star,
  Search,
  ArrowDown,
} from "lucide-react";
import { getSafeProjects, getSafeSiteSettings, prisma, withDbTimeout } from "@/lib/db";
import { getContactLinks } from "@/lib/contact-links";
import { FAQSection } from "@/components/home/FAQSection";
import { TestimonialSection } from "@/components/home/TestimonialSection";
import { PricingSection } from "@/components/marketing/PricingSection";
import { ProcessSteps } from "@/components/marketing/ProcessSteps";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";

export const revalidate = 300;

export const metadata: Metadata = { alternates: { canonical: "/" } };

const INDUSTRIES = [
  { icon: Stethoscope, name: "Clinics & Doctors", href: "/landing/clinic-website" },
  { icon: UtensilsCrossed, name: "Restaurants & Cafés", href: "/contact?type=Business%20Website" },
  { icon: Building2, name: "Real Estate & Builders", href: "/contact?type=Business%20Website" },
  { icon: GraduationCap, name: "Schools & Coaching", href: "/contact?type=Business%20Website" },
  { icon: Store, name: "Shops & Showrooms", href: "/contact?type=Online%20Store" },
  { icon: Scissors, name: "Salons, Spas & Gyms", href: "/contact?type=Booking%20System" },
  { icon: Wrench, name: "Home Services & Interiors", href: "/contact?type=Business%20Website" },
  { icon: Rocket, name: "Startups & New Brands", href: "/contact?type=Website%20%2B%20Ads" },
];

const SERVICES = [
  {
    icon: Globe,
    title: "Business Websites",
    desc: "Fast, mobile-friendly websites that make your business look trustworthy and send enquiries to your WhatsApp.",
    from: "From ₹14,999",
  },
  {
    icon: Megaphone,
    title: "Website + Google / Meta Ads",
    desc: "A landing page built to convert, plus ad setup and tracking — so you know exactly what each rupee brings back.",
    from: "From ₹49,999",
  },
  {
    icon: ShoppingCart,
    title: "Online Stores",
    desc: "Sell online with UPI, cards and cash-on-delivery via Razorpay, with simple order and stock management.",
    from: "Quote after call",
  },
  {
    icon: CalendarCheck,
    title: "Booking & Custom Software",
    desc: "Appointment booking, billing, inventory, CRM — simple tools that replace notebooks, Excel and WhatsApp chaos.",
    from: "Quote after call",
  },
];

const WHY_ME = [
  {
    icon: UserCheck,
    title: "You talk to the person building it",
    desc: "No sales team, no middlemen. Your WhatsApp comes straight to me.",
  },
  {
    icon: Megaphone,
    title: "Developer + ads marketer",
    desc: "I also run Google & Meta ads, so your site is built to bring enquiries — not just to look nice.",
  },
  {
    icon: IndianRupee,
    title: "Fixed price, pay on approval",
    desc: "Price agreed upfront. 50% to start, 50% only after you approve the finished site.",
  },
  {
    icon: KeyRound,
    title: "You own everything",
    desc: "Domain in your name, full access, no lock-in. Leave any time and take it all with you.",
  },
];

export default async function HomePage() {
  const [projects, settings, dbFaqs] = await Promise.all([
    getSafeProjects(),
    getSafeSiteSettings(),
    withDbTimeout(
      prisma.fAQ.findMany({ where: { isPublished: true }, orderBy: { displayOrder: "asc" } }),
      2000,
      []
    ),
  ]);
  const { phone, callHref, whatsappHref } = getContactLinks(settings);
  const recentWork = projects.slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* ── Hero ───────────────────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-b from-amber-50/70 via-white to-white">
        <div className="absolute inset-0 bg-grid-pattern bg-radial-gradient-mask pointer-events-none opacity-60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-200 text-amber-800 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              Websites & Ads for Businesses in Chennai and across India
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0a192f] tracking-tight leading-[1.1]">
              Websites That Bring <span className="gradient-text-gold">Customers</span> to Your Business
            </h1>

            <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Get a fast, mobile-friendly website with Google &amp; Meta ads that bring real calls and
              WhatsApp enquiries — all at one fixed price, starting from{" "}
              <strong className="text-[#0a192f]">₹14,999</strong>.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 font-bold text-base hover:brightness-105 transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
              >
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <TrackedContactLink
                channel="whatsapp"
                href={whatsappHref}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#25D366] text-white font-bold text-base hover:brightness-95 transition-all shadow-lg shadow-green-500/20 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp Me
              </TrackedContactLink>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-slate-600">
              {["Fixed price, no hidden charges", "Pay 50% after approval", "Live in 7–14 days"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Illustration: how a customer finds you — ad → website → WhatsApp enquiry */}
          <div className="lg:col-span-5 flex justify-center" aria-hidden="true">
            <div className="w-full max-w-sm">
              <p className="text-center text-xs font-bold uppercase tracking-widest text-amber-700 mb-4">
                How customers find you
              </p>

              {/* Step 1: the ad */}
              <div className="relative rounded-2xl bg-white border border-slate-200 shadow-lg p-4">
                <span className="absolute -top-3 left-4 px-2.5 py-0.5 rounded-full bg-[#0a192f] text-white text-[10px] font-bold">
                  1 · They see your ad
                </span>
                <div className="flex items-center gap-2 rounded-full bg-slate-50 border border-slate-200 px-3 py-1.5 text-[11px] text-slate-500 mt-1">
                  <Search className="w-3.5 h-3.5" /> dentist near velachery
                </div>
                <div className="mt-3 space-y-0.5">
                  <div className="text-[10px] text-slate-500">
                    <span className="font-bold text-slate-700">Sponsored</span> · smiledentalcare.in
                  </div>
                  <div className="text-sm font-bold text-blue-700">Smile Dental Care – Gentle Dentist in Velachery</div>
                  <div className="text-[11px] text-slate-500">Painless treatment · Open today · Book on WhatsApp</div>
                </div>
                <div className="mt-2 flex gap-1.5 text-[9px] font-semibold text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700">Google</span>
                  <span className="px-2 py-0.5 rounded bg-pink-50 text-pink-700">Instagram</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">Facebook</span>
                </div>
              </div>

              <div className="flex justify-center py-1.5 text-amber-500">
                <ArrowDown className="w-5 h-5" />
              </div>

              {/* Step 2: the website */}
              <div className="relative rounded-2xl bg-white border border-slate-200 shadow-lg p-4">
                <span className="absolute -top-3 left-4 px-2.5 py-0.5 rounded-full bg-[#0a192f] text-white text-[10px] font-bold">
                  2 · They visit your website
                </span>
                <div className="mt-1 rounded-xl bg-gradient-to-br from-sky-100 to-amber-50 p-3 space-y-1.5">
                  <div className="text-[13px] font-extrabold text-[#0a192f] leading-tight">Gentle dental care in Velachery</div>
                  <div className="flex text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <div className="flex gap-1.5 pt-0.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0a192f] text-white text-[9px] font-bold">
                      <Phone className="w-2.5 h-2.5" /> Call Now
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#25D366] text-white text-[9px] font-bold">
                      <MessageCircle className="w-2.5 h-2.5" /> WhatsApp
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center py-1.5 text-amber-500">
                <ArrowDown className="w-5 h-5" />
              </div>

              {/* Step 3: the enquiry */}
              <div className="relative rounded-2xl bg-white border-2 border-[#25D366]/40 shadow-xl shadow-green-500/10 p-4 animate-float-slow">
                <span className="absolute -top-3 left-4 px-2.5 py-0.5 rounded-full bg-[#25D366] text-white text-[10px] font-bold">
                  3 · You get the enquiry
                </span>
                <div className="mt-1 flex gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <div className="text-[11px] leading-snug">
                    <div className="font-bold text-[#0a192f]">New WhatsApp message</div>
                    <div className="mt-1 rounded-lg rounded-tl-none bg-emerald-50 px-2.5 py-1.5 text-slate-700">
                      Hi, saw your website. Need an appointment for tooth pain tomorrow 🙏
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-center text-[11px] text-slate-500 mt-4">Example: a dental clinic in Chennai</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Who I help ─────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">Built for Businesses Like Yours</h2>
          <p className="text-sm text-slate-600">If your customers search on Google or scroll Instagram, you need to be there.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INDUSTRIES.map(({ icon: Icon, name, href }) => (
            <Link
              key={name}
              href={href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 flex flex-col items-center text-center gap-3 shadow-sm hover:border-amber-300 hover:shadow-md transition-all"
            >
              <span className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Icon className="w-6 h-6" />
              </span>
              <span className="text-sm font-semibold text-[#0a192f]">{name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Services ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">What I Do</h2>
            <p className="text-sm text-slate-600">Everything you need to get found online and turn visitors into enquiries.</p>
          </div>
          <Link href="/services" className="text-sm font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1">
            All services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc, from }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col">
              <Icon className="w-8 h-8 text-amber-600" />
              <h3 className="font-bold text-[#0a192f] mt-4">{title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">{desc}</p>
              <p className="text-sm font-bold text-amber-700 mt-4">{from}</p>
            </div>
          ))}
        </div>
      </section>

      <PricingSection />

      {/* ── Recent work (appears once projects are published in Admin) ─────────── */}
      {recentWork.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">Recent Work</h2>
            <Link href="/projects" className="text-sm font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recentWork.map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.slug}`}
                className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[16/9] bg-slate-100">
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0a192f] group-hover:text-amber-700 transition-colors">{p.title}</h3>
                  {p.businessType && <p className="text-xs font-semibold text-amber-700 mt-1">{p.businessType}</p>}
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2">{p.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ProcessSteps />

      {/* ── Why me ─────────────────────────────────────────────────────────────── */}
      <section className="bg-[#0a192f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-10">Why Work With Me</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_ME.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="space-y-3">
                <Icon className="w-7 h-7 text-amber-400" />
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />

      <FAQSection items={dbFaqs} />

      {/* ── Final CTA ──────────────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-white border border-amber-200 p-8 sm:p-14 text-center space-y-5">
          <ShieldCheck className="w-10 h-10 text-amber-600 mx-auto" />
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0a192f]">Let&apos;s Get Your Business Online</h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Free 15-minute consultation. No obligation. Tell me about your business and I&apos;ll suggest the right
            package — with a fixed price.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4af37] text-slate-950 font-bold hover:opacity-95 inline-flex items-center justify-center gap-2"
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <TrackedContactLink
              channel="phone"
              href={callHref}
              className="px-8 py-4 rounded-xl bg-white border border-slate-200 text-[#0a192f] font-semibold hover:border-amber-400 inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-amber-600" /> Call {phone}
            </TrackedContactLink>
          </div>
        </div>
      </section>
    </div>
  );
}
