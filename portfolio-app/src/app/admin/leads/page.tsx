import type { Lead } from "@prisma/client";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { LeadsInbox } from "@/components/admin/LeadsInbox";

export const revalidate = 0;

export default async function AdminLeadsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  // Real leads only: no demo placeholders, so the inbox and CSV never mix in fake data.
  let leads: Lead[] = [];

  try {
    const dbLeads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    });
    leads = dbLeads ?? [];
  } catch (e) {
    console.warn("Failed to fetch leads from DB, using fallback leads:", e);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] tracking-tight">
          Inquiries & Leads Inbox
        </h1>
        <p className="text-xs text-slate-500">
          View client requirements, update status, record notes, and export lead databases as CSV.
        </p>
      </div>

      <LeadsInbox initialLeads={leads} />
    </div>
  );
}
