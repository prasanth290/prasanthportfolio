import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();

    const { clientName, clientRole, company, avatarUrl, quote, rating, projectSlug, isPublished, displayOrder } = body;
    const str = (v: unknown) => typeof v === "string";
    const testimonial = await prisma.testimonial.update({
      where: { id },
      data: {
        ...(str(clientName) ? { clientName } : {}),
        ...(str(clientRole) ? { clientRole } : {}),
        ...(str(company) ? { company } : {}),
        ...(avatarUrl === null || str(avatarUrl) ? { avatarUrl: avatarUrl || null } : {}),
        ...(str(quote) ? { quote } : {}),
        ...(typeof rating === "number" ? { rating: Math.min(5, Math.max(1, Math.round(rating))) } : {}),
        ...(projectSlug === null || str(projectSlug) ? { projectSlug: projectSlug || null } : {}),
        ...(typeof isPublished === "boolean" ? { isPublished } : {}),
        ...(typeof displayOrder === "number" ? { displayOrder } : {}),
      },
    });

    return NextResponse.json({ success: true, testimonial });
  } catch (error) {
    console.error("PUT /api/testimonials/[id] error:", error);
    return NextResponse.json({ error: "Failed to update testimonial" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await prisma.testimonial.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/testimonials/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete testimonial" }, { status: 500 });
  }
}
