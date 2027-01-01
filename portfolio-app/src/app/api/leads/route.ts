import { NextResponse } from "next/server";
import { prisma, getSafeSiteSettings } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// GET /api/leads (Admin only)
export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ leads });
  } catch (error) {
    console.error("GET /api/leads error:", error);
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}

// POST /api/leads (Public lead capture with rate limiting & bot prevention)
export async function POST(req: Request) {
  try {
    // 1. Rate Limiting Check (5 submissions per IP per 10 minutes)
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous-ip";
    const rateLimit = checkRateLimit(ip, 5, 10 * 60 * 1000);
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: "Too many submission attempts. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      name,
      email,
      phone,
      projectType,
      budgetRange,
      message,
      utmSource,
      utmCampaign,
      utmMedium,
      utmTerm,
      gclid,
      gbraid,
      wbraid,
      pageUrl,
      website_hp,
      elapsedMs,
    } = body;

    // 2. Honeypot check (Bots that auto-fill all form fields will trigger this)
    if (website_hp) {
      // Silently return success to fool bots without creating database clutter
      return NextResponse.json({ success: true, leadId: "hp_blocked" });
    }

    // 2b. Too-fast check: a person needs more than 3 seconds to fill the form; bots don't.
    if (typeof elapsedMs === "number" && elapsedMs < 3000) {
      return NextResponse.json({ success: true, leadId: "fast_blocked" });
    }

    // India-first: a mobile/WhatsApp number is required, email is optional.
    if (!name || !projectType || (!phone && !email)) {
      return NextResponse.json({ error: "Please enter your name and mobile number." }, { status: 400 });
    }

    if (email && (!EMAIL_RE.test(String(email)) || String(email).length > 200)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (phone && String(phone).replace(/\D/g, "").length < 10) {
      return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 400 });
    }
    if (String(name).length > 120 || String(message || "").length > 5000 || String(phone || "").length > 40) {
      return NextResponse.json({ error: "One of the fields is too long." }, { status: 400 });
    }

    // 2c. Duplicate check (stored in the database, so it works across Vercel servers):
    // the same phone or email within 10 minutes counts once, and only 3 per day are kept.
    const contactMatch = [
      ...(phone ? [{ phone: String(phone) }] : []),
      ...(email ? [{ email: String(email) }] : []),
    ];
    const now = Date.now();
    const recentFromSame = await prisma.lead.findMany({
      where: { OR: contactMatch, createdAt: { gte: new Date(now - 24 * 60 * 60 * 1000) } },
      select: { id: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
    if (recentFromSame.length > 0) {
      const latest = recentFromSame[0];
      if (recentFromSame.length >= 3 || now - latest.createdAt.getTime() < 10 * 60 * 1000) {
        return NextResponse.json({ success: true, leadId: latest.id });
      }
    }

    const fromGoogleAds = Boolean(gclid || gbraid || wbraid);
    const attributionDetails = [
      gclid ? `Google Click ID (gclid): ${String(gclid).slice(0, 200)}` : "",
      gbraid ? `Google Click ID (gbraid): ${String(gbraid).slice(0, 200)}` : "",
      wbraid ? `Google Click ID (wbraid): ${String(wbraid).slice(0, 200)}` : "",
      utmMedium ? `Medium: ${utmMedium}` : "",
      utmTerm ? `Keyword/Search Term: ${utmTerm}` : "",
      pageUrl ? `Page: ${String(pageUrl).slice(0, 200)}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    const lead = await prisma.lead.create({
      data: {
        name,
        email: email || "",
        phone: phone || null,
        projectType,
        budgetRange: budgetRange || null,
        message: message || "",
        utmSource: utmSource || (fromGoogleAds ? "google-ads" : null),
        utmCampaign: utmCampaign || null,
        notes: attributionDetails || null,
        status: "NEW",
      },
    });

    // 3. Optional Email Alert (Resend integration if configured in process.env)
    const resendApiKey = process.env.RESEND_API_KEY;
    const settings = await getSafeSiteSettings();
    // Admin -> Settings -> Notification email wins, so it can be changed without redeploying.
    const notificationEmail =
      settings.notification_email || process.env.NOTIFICATION_EMAIL || settings.contact_email;
    if (resendApiKey) {
      try {
        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(8000),
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            // Must be an address on a domain verified in Resend. Until you verify your own,
            // Resend's shared sender works (it can only deliver to your Resend account email).
            from: process.env.RESEND_FROM || "Portfolio Leads <onboarding@resend.dev>",
            ...(email ? { reply_to: email } : {}),
            to: notificationEmail,
            subject: `New lead: ${String(name).slice(0, 60)} (${String(projectType).slice(0, 60)})`,
            html: `
              <h2>New Lead Received!</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email || "N/A")}</p>
              <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone || "N/A")}</p>
              <p><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
              <p><strong>Budget Range:</strong> ${escapeHtml(budgetRange || "N/A")}</p>
              <p><strong>Source:</strong> ${escapeHtml(utmSource || (fromGoogleAds ? "google-ads" : "direct/organic"))} ${utmCampaign ? "/ " + escapeHtml(utmCampaign) : ""}</p>
              <p><strong>Message:</strong></p>
              <p style="background: #f4f4f4; padding: 12px; border-radius: 6px;">${escapeHtml(message || "(none)")}</p>
            `,
          }),
        });
        if (!emailRes.ok) {
          throw new Error(`Resend returned ${emailRes.status}: ${(await emailRes.text()).slice(0, 300)}`);
        }
      } catch (emailErr) {
        console.error(`[leads] Email alert failed for lead ${lead.id}:`, emailErr);
        // The lead is saved, so the visitor still sees success. Flag it in Admin → Leads.
        const warning = "⚠ Email alert may not have been delivered (see Vercel logs)";
        try {
          await prisma.lead.update({
            where: { id: lead.id },
            data: { notes: [warning, attributionDetails].filter(Boolean).join(" | ") },
          });
        } catch (noteErr) {
          console.error("[leads] Could not flag the failed email alert:", noteErr);
        }
      }
    } else {
      console.warn(`[leads] RESEND_API_KEY is not set, so no email alert was sent for lead ${lead.id}.`);
    }

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (error) {
    console.error("POST /api/leads error:", error);
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}
