import { Project } from "@/lib/notion";
import { ProgressBar } from "./ProgressBar";
import { FileLinks } from "./FileLinks";
import { Calendar, User, Tag, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectDetails({ project }: { project: Project }) {
  const format = (sum: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(sum);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "TBD";
    return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(dateStr));
  };

  const statusColors: Record<string, string> = {
    Completed: "bg-emerald-50 text-emerald-700 border-emerald-100",
    "In Progress": "bg-blue-50 text-blue-700 border-blue-100",
    "On Hold": "bg-amber-50 text-amber-700 border-amber-100",
    Active: "bg-blue-50 text-blue-700 border-blue-100",
  };
  const statusColor = statusColors[project.status] || "bg-neutral-50 text-neutral-700 border-neutral-200";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Overview Block */}
      <section className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-sm">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-6 flex items-center gap-2">
          <Activity size={24} className="text-neutral-400" />
          Overview
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-neutral-500 flex items-center gap-2">
                <User size={16} /> Client
              </span>
              <span className="text-lg font-medium text-neutral-900">{project.clientName}</span>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-neutral-500 flex items-center gap-2">
                <Calendar size={16} /> Timeline
              </span>
              <span className="text-lg font-medium text-neutral-900">
                {formatDate(project.startDate)} - {formatDate(project.endDate)}
              </span>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-neutral-500 flex items-center gap-2">
                <Tag size={16} /> Status
              </span>
              <div className="pt-1">
                <span className={cn("text-sm font-medium px-3 py-1.5 rounded-full border", statusColor)}>
                  {project.status}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-neutral-500">Progress</span>
                <span className="text-sm font-semibold text-neutral-900">{project.progress}%</span>
              </div>
              <ProgressBar progress={project.progress} />
            </div>
          </div>
        </div>
      </section>

      {/* Financials Block */}
      <section className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-sm">
        <h2 className="text-xl font-semibold text-neutral-900 mb-6">Financials</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 flex flex-col gap-1">
            <span className="text-sm text-neutral-500 font-medium tracking-wide uppercase">Total Value</span>
            <span className="text-2xl font-semibold text-neutral-900">{format(project.totalAmount)}</span>
          </div>
          <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex flex-col gap-1">
            <span className="text-sm text-emerald-600 font-medium tracking-wide uppercase">Received</span>
            <span className="text-2xl font-semibold text-emerald-700">{format(project.amountReceived)}</span>
          </div>
          <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-100 flex flex-col gap-1">
            <span className="text-sm text-amber-600 font-medium tracking-wide uppercase">Pending</span>
            <span className="text-2xl font-semibold text-amber-700">{format(project.pendingAmount)}</span>
          </div>
        </div>
      </section>

      {/* Files & Links Block */}
      <section className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-sm">
        <h2 className="text-xl font-semibold text-neutral-900 mb-6">Files & Links</h2>
        <FileLinks files={project.files} />
      </section>

    </div>
  );
}
