import { cn } from "@/lib/utils";

export function LeadScore({ score }: { score: number }) {
  const color =
    score >= 80
      ? "text-green-400"
      : score >= 50
        ? "text-yellow-400"
        : "text-red-400";

  const bgColor =
    score >= 80
      ? "bg-green-400/10"
      : score >= 50
        ? "bg-yellow-400/10"
        : "bg-red-400/10";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        color,
        bgColor,
      )}
    >
      {score}
    </span>
  );
}
