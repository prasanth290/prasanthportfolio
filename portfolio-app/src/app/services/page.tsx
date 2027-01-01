import Link from "next/link";
import type { Metadata } from "next";
import {
  Globe,
  Megaphone,
  ShoppingCart,
  CalendarCheck,
  RefreshCw,
  Wrench,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { getSafeSiteSettings } from "@/lib/db";
import { getContactLinks } from "@/lib/contact-links";
import { PricingSection } from "@/components/marketing/PricingSection";
import { ProcessSteps } from "@/components/marketing/ProcessSteps";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { CARE_PLAN } from "@/lib/site-defaults";

export const metadata: Metadata = {
  title: "Website Design, Google Ads & Custom Software Services | GrowthSite",
  description:
    "Business websites from ₹14,999, website + Google/Meta ads packages, online stores, booking systems and custom software for Indian businesses. Fixed prices.",
  alternates: { canonical: "/services" },
};

export const revalidate = 300;

const SERVICES = [
  {
    icon: Globe,
    title: "Business Websites",
    price: "From ₹14,999",
    desc: "A professional website that makes customers trust you before they call.",
    points: [
      "Mobile-friendly design, loads fast on 4G",
      "WhatsApp chat, click-to-call & enquiry form",
      "Google Maps, business hours & reviews",
      "Basic SEO so you show up in local searches",
    ],
    type: "Business Website",
  },
  {
    icon: Megaphone,
    title: "Website + Google / Meta Ads",
    price: "From ₹49,999",
    desc: "For businesses that want enquiries, not just an online brochure.",
    points: [
      "Landing page designed for ads",
      "Google Ads or Facebook/Instagram ads setup",
      "Tracking of every form, call & WhatsApp click",
      "Weekly report: leads, cost per lead, what's working",
    ],
    type: "Website + Ads",
  },
  {
    icon: ShoppingCart,
    title: "Online Stores",
    price: "Quote after call",
    desc: "Sell your products online and take payments directly.",
    points: [
      "Product catalogue with photos & variants",
      "UPI, cards & COD via Razorpay",
      "Order notifications on WhatsApp / email",
      "Simple stock & order management",
    ],
    type: "Online Store",
  },
  {
    icon: CalendarCheck,
    title: "Booking & Custom Software",
    price: "Clinics ₹34,999 · Others: quote",
    desc: "Replace notebooks, Excel sheets and WhatsApp chaos with a simple tool.",
    points: [
      "Appointment & table booking systems",
      "Billing, inventory and customer records (CRM)",
      "Staff logins with different access levels",
      "Works on phone and computer — no app install",
    ],
    type: "Custom Software",
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    price: "Quote after call",
    desc: "Old, slow or not mobile-friendly? I'll rebuild it without losing your Google ranking.",
    points: [
      "Modern design on your existing domain",
      "Faster loading & mobile-first layout",
      "Old page links redirected (keeps SEO)",
      "Enquiry tracking added",
    ],
    type: "Website Redesign",
  },
  {
    icon: Wrench,
    title: CARE_PLAN.name,
    price: CARE_PLAN.price,
    desc: "I look after your website so you can focus on your business.",
    points: [...CARE_PLAN.features, "Priority WhatsApp support"],
    type: "Other",
  },
];

const FAQS = [
  {
    q: "Which package should I choose?",
    a: "If you're new online, Starter is enough to look professional and get found. If you want to edit content yourself and get more Google enquiries, choose Business. If you're ready to spend on ads, choose Website + Leads. Not sure? WhatsApp me and I'll recommend honestly — even if it's the cheapest one.",
  },
  {
    q: "Do I need to provide the content?",
    a: "You share your logo, photos and basic details about your services. I'll write and organise the website text from that — no need to prepare everything perfectly.",
  },
  {
    q: "Can you work with businesses anywhere in India?",
    a: "Yes. Everything is done over WhatsApp, phone and video call, so I work with businesses anywhere in India.",
  },
  {
    q: "What if I already have a domain or website?",
    a: "No problem. I can build on your existing domain and move your website over without downtime.",
  },
];

export default async function ServicesPage() {
  const settings = await getSafeSiteSettings();
  const { whatsappHref } = getContactLinks(settings);

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-b from-amber-50/70 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 text-center space-y-5">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0a192f] tracking-tight">
            Services & Pricing
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            Websites, ads and simple business software for Indian businesses — with fixed prices you know before we
            start.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 font-bold hover:brightness-105 inline-flex items-center justify-center gap-2"
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <TrackedContactLink
              channel="whatsapp"
              href={whatsappHref}
              className="px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-bold hover:brightness-95 inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Ask on WhatsApp
            </TrackedContactLink>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, price, desc, points, type }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <Icon className="w-8 h-8 text-amber-600" />
                <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-1">
                  {price}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#0a192f] mt-4">{title}</h2>
              <p className="text-sm text-slate-600 mt-1.5">{desc}</p>
              <ul className="mt-4 space-y-2 flex-1">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?type=${encodeURIComponent(type)}`}
                className="mt-5 text-sm font-bold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1"
              >
                Enquire <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <PricingSection title="Website Packages" />

      <ProcessSteps />

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] text-center mb-8">Questions About Services</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <summary className="cursor-pointer list-none font-semibold text-[#0a192f] flex justify-between gap-4">
                {f.q}
                <span className="text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
              </summary>
              <p className="text-sm text-slate-600 leading-relaxed mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
