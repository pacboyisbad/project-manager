import { cn } from "@/lib/utils";

export function ProgressBar({ progress, className }: { progress: number; className?: string }) {
  let colorClass = "bg-emerald-500"; // >= 80% Green
  if (progress < 40) colorClass = "bg-rose-500"; // < 40% Red
  else if (progress < 80) colorClass = "bg-amber-400"; // 40-80% Yellow

  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className={cn("w-full bg-neutral-100 rounded-full h-1.5 overflow-hidden", className)}>
      <div
        className={cn("h-full transition-all duration-700 ease-out rounded-full", colorClass)}
        style={{ width: `${clampedProgress}%` }}
      />
    </div>
  );
}
