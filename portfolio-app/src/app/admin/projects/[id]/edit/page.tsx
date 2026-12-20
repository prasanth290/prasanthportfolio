import type { Project } from "@prisma/client";
import { redirect, notFound } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma, FALLBACK_PROJECTS } from "@/lib/db";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const { id } = await params;
  let project: Project | null = null;
  try {
    project = await prisma.project.findUnique({ where: { id } });
  } catch (e) {
    console.warn("Failed to find project by id in DB:", e);
  }

  if (!project) {
    project = FALLBACK_PROJECTS.find((p) => p.id === id || p.slug === id) || null;
  }

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] tracking-tight">
          Edit Project Entry
        </h1>
        <p className="text-xs text-slate-500">
          Update project details, live demo URL, or screenshots for &ldquo;<span className="text-[#0a192f] font-semibold">{project.title}</span>&rdquo;.
        </p>
      </div>

      <ProjectForm initialData={project} />
    </div>
  );
}
