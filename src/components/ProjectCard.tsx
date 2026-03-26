import Link from "next/link";
import { Project } from "@/lib/notion";
import { ProgressBar } from "./ProgressBar";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const format = (sum: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(sum);

  const statusColors: Record<string, string> = {
    Completed: "bg-emerald-50 text-emerald-700 border-emerald-100",
    "In Progress": "bg-blue-50 text-blue-700 border-blue-100",
    "On Hold": "bg-amber-50 text-amber-700 border-amber-100",
    Active: "bg-blue-50 text-blue-700 border-blue-100",
  };

  const statusColor = statusColors[project.status] || "bg-neutral-50 text-neutral-700 border-neutral-200";

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group block bg-white rounded-2xl p-6 border border-neutral-100 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.02)] hover:shadow-lg transition-all duration-300 hover:border-neutral-200 cursor-pointer"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold text-neutral-900 leading-tight group-hover:text-blue-600 transition-colors">
            {project.name}
          </h3>
          <p className="text-sm text-neutral-500 mt-1">{project.clientName}</p>
        </div>
        <span
          className={cn(
            "text-xs font-medium px-2.5 py-1 rounded-full border",
            statusColor
          )}
        >
          {project.status}
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex flex-col">
            <span className="text-neutral-500 mb-1 text-xs uppercase tracking-wider font-semibold">Received</span>
            <span className="font-medium text-neutral-900">{format(project.amountReceived)}</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-neutral-500 mb-1 text-xs uppercase tracking-wider font-semibold">Pending</span>
            <span className={`font-medium ${project.pendingAmount > 0 ? "text-amber-600" : "text-emerald-600"}`}>
              {format(project.pendingAmount)}
            </span>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Progress</span>
            <span className="text-xs font-medium text-neutral-700">{project.progress}%</span>
          </div>
          <ProgressBar progress={project.progress} />
        </div>
      </div>
    </Link>
  );
}
