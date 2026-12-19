import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { RATE_LIMIT_KEY_PREFIX } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// Settings anyone may read (used by the contact widget). Everything else, e.g. notification_email
// and private notes, is returned only to a logged-in admin.
const PUBLIC_SETTING_KEYS = new Set(["whatsapp_number", "contact_phone", "whatsapp_message"]);

export async function GET() {
  try {
    const isAdmin = Boolean(await getAdminSession());
    const settings = await prisma.siteSetting.findMany();
    const settingsMap = settings.reduce((acc, curr) => {
      if (curr.key.startsWith(RATE_LIMIT_KEY_PREFIX)) return acc; // internal login-limit rows
      if (isAdmin || PUBLIC_SETTING_KEYS.has(curr.key)) acc[curr.key] = curr.value;
      return acc;
    }, {} as Record<string, string>);

    return NextResponse.json({ settings: settingsMap });
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { settings } = body as { settings: Record<string, string> };

    if (!settings || typeof settings !== "object") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    for (const [key, value] of Object.entries(settings)) {
      if (!/^[a-z0-9_]{1,64}$/.test(key) || key.startsWith(RATE_LIMIT_KEY_PREFIX)) continue; // ignore unexpected keys
      await prisma.siteSetting.upsert({
        where: { key },
        update: { value: String(value) },
        create: { key, value: String(value) },
      });
    }

    // Immediately purge and revalidate cache across pages
    try {
      revalidatePath("/", "layout");
      revalidatePath("/privacy-policy");
      revalidatePath("/admin/settings");
      revalidatePath("/contact");
    } catch (e) {
      console.warn("revalidatePath error:", e);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/settings error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
