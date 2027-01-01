import type { Testimonial } from "@prisma/client";
import { prisma } from "@/lib/db";
import { Star, MessageSquareQuote } from "lucide-react";

export async function TestimonialSection() {
  let testimonials: Testimonial[] = [];
  try {
    testimonials = await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
    });
  } catch (e) {
    console.warn("Failed to fetch published testimonials, hiding the section:", e);
  }

  // Only real reviews from Admin → Testimonials are shown; finished projects appear under "Recent Work".
  if (testimonials.length === 0) return null;

  return (
    <section className="py-20 bg-slate-50/80 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold uppercase tracking-wider">
            <MessageSquareQuote className="w-4 h-4 text-amber-700" />
            <span>Clients</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a192f]">
            Recent Clients
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            Businesses I&apos;ve built websites and software for.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="glass-card p-8 rounded-3xl border border-slate-200 space-y-6 flex flex-col justify-between hover:border-amber-400/50 shadow-sm transition-colors"
            >
              <div className="space-y-4">
                <div className="flex text-amber-500">
                  {Array.from({ length: t.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-amber-400 flex items-center justify-center font-bold text-white text-sm shadow-sm">
                  {t.clientName.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-[#0a192f] text-sm">{t.clientName}</div>
                  <div className="text-xs text-amber-700">{t.clientRole} • {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <p className="text-xs text-slate-500 italic">
            Want to speak to a past client? Ask me — I&apos;m happy to connect you.
          </p>
        </div>
      </div>
    </section>
  );
}
