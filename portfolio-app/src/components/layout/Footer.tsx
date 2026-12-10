"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { trackContactClick } from "@/lib/track";

interface FooterProps {
  phone: string;
  callHref: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  linkedinUrl?: string;
}

export function Footer({ phone, callHref, whatsappHref, email, emailHref, linkedinUrl }: FooterProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-14 pb-10 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-slate-200">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-200 flex items-center justify-center text-slate-950 shadow-md shadow-amber-500/20">
                <Code2 className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-bold text-lg text-[#0a192f]">
                Prasanth<span className="text-amber-600">.dev</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Websites, Google &amp; Meta ads, and simple business software for businesses in Chennai and across
              India.
            </p>
            <p className="text-sm inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-600" /> Chennai, Tamil Nadu
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold text-[#0a192f] uppercase tracking-wider">Services</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-amber-700">Business Websites</Link></li>
              <li><Link href="/landing/website-and-ads" className="hover:text-amber-700">Website + Google / Meta Ads</Link></li>
              <li><Link href="/landing/clinic-website" className="hover:text-amber-700">Clinic & Doctor Websites</Link></li>
              <li><Link href="/services" className="hover:text-amber-700">Online Stores & Custom Software</Link></li>
              <li><Link href="/services#pricing" className="hover:text-amber-700">Pricing</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold text-[#0a192f] uppercase tracking-wider">Pages</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/projects" className="hover:text-amber-700">My Work</Link></li>
              <li><Link href="/about" className="hover:text-amber-700">About</Link></li>
              <li><Link href="/contact" className="hover:text-amber-700">Get a Free Quote</Link></li>
              {linkedinUrl && (
                <li>
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-700">
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold text-[#0a192f] uppercase tracking-wider">Contact</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick("whatsapp")}
                  className="inline-flex items-center gap-2 font-semibold text-[#128C7E] hover:underline"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp me
                </a>
              </li>
              <li>
                <a href={callHref} onClick={() => trackContactClick("phone")} className="inline-flex items-center gap-2 hover:text-amber-700">
                  <Phone className="w-4 h-4 text-amber-600" /> {phone}
                </a>
              </li>
              <li>
                <a href={emailHref} onClick={() => trackContactClick("email")} className="inline-flex items-center gap-2 hover:text-amber-700 break-all">
                  <Mail className="w-4 h-4 text-amber-600 shrink-0" /> {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Prasanth. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#0a192f]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#0a192f]">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
