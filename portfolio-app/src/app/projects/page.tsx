import { getSafeProjects } from "@/lib/db";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { Layers } from "lucide-react";

export const metadata = {
  title: "My Work — Websites & Projects | GrowthSite",
  description:
    "Websites, online stores and business software I've built for clients.",
  alternates: { canonical: "/projects" },
};

export const revalidate = 300;

export default async function ProjectsPage() {
  const projects = await getSafeProjects();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
          <Layers className="w-3.5 h-3.5 text-amber-700" />
          <span>Portfolio</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0a192f] tracking-tight">
          My Work
        </h1>
        <p className="text-slate-600 text-base">
          Websites, online stores and business tools I&apos;ve built. Click any project to see what it does and the results.
        </p>
      </div>

      <ProjectsGrid initialProjects={projects} />
    </div>
  );
}
