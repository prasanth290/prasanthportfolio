import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const project = await prisma.project.findFirst({
      where: { OR: [{ id }, { slug: id }] },
    });

    // Drafts (and their demo credentials) are visible to the admin only.
    if (!project || (project.status !== "PUBLISHED" && !(await getAdminSession()))) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({ project });
  } catch (error) {
    console.error("GET /api/projects/[id] error:", error);
    return NextResponse.json({ error: "Failed to fetch project" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();

    const {
      title,
      slug,
      category,
      businessType,
      problemSolved,
      keyResults,
      shortDesc,
      fullDesc,
      techStack,
      demoUrl,
      demoCredentials,
      status,
      isFeatured,
      coverImage,
      galleryImages,
      displayOrder,
    } = body;

    const project = await prisma.project.upsert({
      where: { id },
      update: {
        title,
        slug,
        category,
        businessType: businessType || null,
        problemSolved: problemSolved || null,
        keyResults: keyResults || null,
        shortDesc,
        fullDesc,
        techStack: typeof techStack === "string" ? techStack : JSON.stringify(techStack || []),
        demoUrl: demoUrl || null,
        demoCredentials: demoCredentials || null,
        status: status || "PUBLISHED",
        isFeatured: Boolean(isFeatured),
        coverImage,
        galleryImages: typeof galleryImages === "string" ? galleryImages : JSON.stringify(galleryImages || []),
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : undefined,
      },
      create: {
        id,
        title,
        slug,
        category,
        businessType: businessType || null,
        problemSolved: problemSolved || null,
        keyResults: keyResults || null,
        shortDesc,
        fullDesc,
        techStack: typeof techStack === "string" ? techStack : JSON.stringify(techStack || []),
        demoUrl: demoUrl || null,
        demoCredentials: demoCredentials || null,
        status: status || "PUBLISHED",
        isFeatured: Boolean(isFeatured),
        coverImage,
        galleryImages: typeof galleryImages === "string" ? galleryImages : JSON.stringify(galleryImages || []),
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : 0,
      },
    });

    revalidatePath("/", "layout"); // show the change on the website now, not after the 5-minute cache
    return NextResponse.json({ success: true, project });
  } catch (error) {
    console.error("PUT /api/projects/[id] error:", error);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const res = await prisma.project.deleteMany({
      where: { OR: [{ id }, { slug: id }] },
    });
    console.log(`Prisma delete project ${id}: ${res.count} record(s) removed.`);

    revalidatePath("/", "layout"); // show the change on the website now, not after the 5-minute cache
    return NextResponse.json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    console.error("DELETE /api/projects/[id] error:", error);
    const msg = error instanceof Error ? error.message : "";
    if (msg.includes("Authentication failed") || msg.includes("provided database credentials")) {
      return NextResponse.json(
        { error: "Supabase Password Error: The database password in your Vercel DATABASE_URL is incorrect. Please reset your password in Supabase Dashboard (Settings -> Database), update DATABASE_URL in Vercel, and redeploy." },
        { status: 500 }
      );
    }
    if (msg.includes("the URL must start with the protocol") || msg.includes("postgresql://")) {
      return NextResponse.json(
        { error: "Please update DATABASE_URL in your Vercel Project Settings to your Supabase PostgreSQL URL (starting with postgresql://)." },
        { status: 500 }
      );
    }
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}

