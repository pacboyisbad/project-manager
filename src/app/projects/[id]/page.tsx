import { getProjects } from "@/lib/notion";
import { ProjectDetails } from "@/components/ProjectDetails";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

export const revalidate = 0;

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="animate-in fade-in duration-700">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors mb-8"
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </Link>

      <header className="mb-8">
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 mb-2">{project.name}</h1>
      </header>

      <ProjectDetails project={project} />
    </div>
  );
}
