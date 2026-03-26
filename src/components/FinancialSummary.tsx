import { Project } from "@/lib/notion";
import { FolderKanban, CheckCircle2, DollarSign, Clock } from "lucide-react";

export function FinancialSummary({ projects }: { projects: Project[] }) {
  const totalProjects = projects.length;
  const activeProjects = projects.filter((p) => p.status !== "Completed" && p.status !== "Done").length;
  const totalRevenue = projects.reduce((acc, p) => acc + p.amountReceived, 0);
  const totalPending = projects.reduce((acc, p) => acc + p.pendingAmount, 0);

  const format = (sum: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(sum);

  const cards = [
    {
      title: "Active Projects",
      value: activeProjects.toString(),
      subtitle: `Out of ${totalProjects} total`,
      icon: <FolderKanban size={18} className="text-neutral-500" />,
    },
    {
      title: "Revenue Received",
      value: format(totalRevenue),
      subtitle: "Lifetime total",
      icon: <CheckCircle2 size={18} className="text-emerald-500" />,
    },
    {
      title: "Pending Amount",
      value: format(totalPending),
      subtitle: "Awaiting payment",
      icon: <Clock size={18} className="text-amber-500" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {cards.map((card, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-neutral-500">{card.title}</h3>
            {card.icon}
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-3xl font-semibold tracking-tight text-neutral-900">{card.value}</span>
            <span className="text-xs text-neutral-400">{card.subtitle}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
