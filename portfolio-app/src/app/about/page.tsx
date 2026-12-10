import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin, Code2, Megaphone, MessageCircle, CheckCircle2, XCircle } from "lucide-react";
import { getSafeSiteSettings } from "@/lib/db";
import { getContactLinks } from "@/lib/contact-links";
import { ProcessSteps } from "@/components/marketing/ProcessSteps";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";

export const metadata: Metadata = {
  title: "About Prasanth | Web Developer & Performance Marketer, Chennai",
  description:
    "I'm Prasanth — I build websites for businesses and run the Google & Meta ads that bring them customers. Based in Chennai, working with businesses across India.",
  alternates: { canonical: "/about" },
};

const PROMISES = [
  "A fixed price before we start — no surprise bills",
  "You only pay the balance after you approve the work",
  "Plain language — no technical jargon",
  "Your domain, website and ad accounts stay in your name",
  "Honest advice, even if it means a smaller project",
];

const NOT_FOR = [
  "Templates sold as \"custom\" with your logo swapped in",
  "Long contracts or lock-in",
  "Promises of guaranteed leads or #1 on Google",
];

export default async function AboutPage() {
  const settings = await getSafeSiteSettings();
  const { whatsappHref } = getContactLinks(settings);
  const name = settings.developer_name || "Prasanth";

  return (
    <div>
      {/* Intro */}
      <section className="bg-gradient-to-b from-amber-50/70 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-100/80 border border-amber-200 rounded-full px-3 py-1">
              <MapPin className="w-3.5 h-3.5" /> Chennai, Tamil Nadu
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0a192f] tracking-tight leading-tight">
              Hi, I&apos;m {name}. I build websites that bring in customers.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Most small businesses don&apos;t need a fancy website. They need more phone calls, WhatsApp messages and
              walk-ins. That&apos;s what I focus on.
            </p>
            <p className="text-slate-600 leading-relaxed">
              I&apos;m a web developer and a performance marketer. That combination matters: I don&apos;t just build a
              website and leave — I know how to run Google and Meta ads, how to track every enquiry, and how to design a
              page so visitors actually contact you. You work directly with me from the first call to launch.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 font-bold hover:brightness-105 inline-flex items-center justify-center gap-2"
              >
                Work With Me <ArrowRight className="w-4 h-4" />
              </Link>
              <TrackedContactLink
                channel="whatsapp"
                href={whatsappHref}
                className="px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-bold hover:brightness-95 inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Me
              </TrackedContactLink>
            </div>
          </div>

          {/* Replace this block with a real photo of you — it builds more trust than anything else on the page. */}
          <div className="md:col-span-4 flex justify-center">
            <div className="w-56 h-56 rounded-3xl bg-gradient-to-br from-amber-400 via-amber-300 to-yellow-200 flex items-center justify-center text-7xl font-extrabold text-[#0a192f] shadow-xl shadow-amber-500/20">
              {name.charAt(0)}
            </div>
          </div>
        </div>
      </section>

      {/* Two skills */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm space-y-3">
          <Code2 className="w-8 h-8 text-amber-600" />
          <h2 className="text-xl font-bold text-[#0a192f]">Web Development</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Fast, mobile-first websites, online stores and simple business tools — booking, billing, inventory and
            customer records. Built with modern technology (Next.js, React, PostgreSQL) so they load quickly and are
            easy to grow.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm space-y-3">
          <Megaphone className="w-8 h-8 text-amber-600" />
          <h2 className="text-xl font-bold text-[#0a192f]">Performance Marketing</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Google Search ads, Facebook &amp; Instagram ads, landing pages and conversion tracking (GA4, Google Ads,
            Meta Pixel). You see how many enquiries come in and what each one costs — no vanity numbers.
          </p>
        </div>
      </section>

      {/* Promises */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0a192f]">What You Can Expect</h2>
            <ul className="space-y-3">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0a192f]">What I Don&apos;t Do</h2>
            <ul className="space-y-3">
              {NOT_FOR.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-slate-700">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProcessSteps title="How We'll Work Together" />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">Have a project in mind?</h2>
        <p className="text-slate-600">Tell me about your business — I&apos;ll reply on WhatsApp with ideas and a price.</p>
        <Link
          href="/contact"
          className="inline-flex px-8 py-4 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4af37] text-slate-950 font-bold hover:opacity-95 items-center gap-2"
        >
          Get a Free Quote <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
