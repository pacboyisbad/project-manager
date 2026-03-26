import { getProjects } from "@/lib/notion";
import { FinancialSummary } from "@/components/FinancialSummary";
import { ProjectCard } from "@/components/ProjectCard";

// Opt out of caching (always fetch live from Notion)
export const revalidate = 0;

export default async function Home() {
  const projects = await getProjects();

  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 mb-2">Dashboard</h1>
        <p className="text-neutral-500">Welcome back. Here's what's happening with your projects.</p>
      </header>

      <FinancialSummary projects={projects} />

      <section>
        <h2 className="text-xl font-semibold tracking-tight text-neutral-900 mb-6">Recent Projects</h2>
        {projects.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-neutral-200 rounded-2xl bg-white shadow-sm">
            <p className="text-neutral-500">No projects found. Please configure your Notion Database.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
