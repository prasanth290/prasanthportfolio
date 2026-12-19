import type { Metadata } from "next";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { getSafeSiteSettings } from "@/lib/db";
import { getContactLinks } from "@/lib/contact-links";
import { ContactForm } from "@/components/contact/ContactForm";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { PROCESS_STEPS } from "@/components/marketing/ProcessSteps";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Get a Free Website Quote | GrowthSite Chennai",
  description:
    "Tell me about your business and get a fixed-price quote for your website, online store or ads on WhatsApp. Free consultation, no obligation.",
  alternates: { canonical: "/contact" },
};

const FAQS = [
  {
    q: "How quickly will you reply?",
    a: "Usually within a few hours on WhatsApp. If it's urgent, just call.",
  },
  {
    q: "Is the consultation really free?",
    a: "Yes. A 15-minute call to understand your business and suggest what you need. No obligation to go ahead.",
  },
  {
    q: "What should I keep ready?",
    a: "Your business name, what you sell or offer, your area, and a couple of competitor or reference websites you like (if any). That's enough to start.",
  },
];

export default async function ContactPage() {
  const settings = await getSafeSiteSettings();
  const { phone, callHref, whatsappHref, email, emailHref } = getContactLinks(settings);

  const channels = [
    {
      channel: "whatsapp" as const,
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Fastest reply",
      href: whatsappHref,
      cls: "bg-[#25D366] text-white border-transparent",
    },
    {
      channel: "phone" as const,
      icon: Phone,
      label: "Call",
      value: phone,
      href: callHref,
      cls: "bg-white text-[#0a192f] border-slate-200",
    },
    {
      channel: "email" as const,
      icon: Mail,
      label: "Email",
      value: email,
      href: emailHref,
      cls: "bg-white text-[#0a192f] border-slate-200",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-amber-50/60 via-white to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: intro + channels */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0a192f] tracking-tight leading-tight">
              Get a Free Quote
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Tell me a little about your business. I&apos;ll reply on WhatsApp with suggestions and a fixed price —
              usually within a few hours.
            </p>
          </div>

          <div className="space-y-3">
            {channels.map(({ channel, icon: Icon, label, value, href, cls }) => (
              <TrackedContactLink
                key={label}
                channel={channel}
                href={href}
                className={`flex items-center gap-4 p-4 rounded-2xl border shadow-sm hover:shadow-md transition-shadow ${cls}`}
              >
                <Icon className="w-6 h-6 shrink-0" />
                <span>
                  <span className="block font-bold">{label}</span>
                  <span className="block text-sm opacity-80 break-all">{value}</span>
                </span>
              </TrackedContactLink>
            ))}
          </div>

          <div className="flex flex-col gap-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-600" /> Chennai — working with businesses across India</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="font-bold text-[#0a192f]">What happens next</h2>
            <ol className="space-y-3">
              {PROCESS_STEPS.map((s) => (
                <li key={s.n} className="flex gap-3 text-sm">
                  <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 font-extrabold flex items-center justify-center shrink-0">
                    {s.n}
                  </span>
                  <span>
                    <span className="block font-semibold text-[#0a192f]">{s.title}</span>
                    <span className="text-slate-600">{s.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Right: form */}
        <div id="lead-form" className="lg:col-span-7 scroll-mt-24">
          <ContactForm source="contact-page" />

          <div className="mt-10 space-y-3">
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
        </div>
      </div>
    </div>
  );
}
